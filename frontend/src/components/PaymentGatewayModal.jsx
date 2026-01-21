import React, { useState, useEffect } from 'react';
import './PaymentGatewayModal.css';
import { AiOutlineClose, AiFillCheckCircle, AiFillLock } from 'react-icons/ai';
import { FaCcVisa, FaCcMastercard, FaCcAmex, FaCreditCard } from 'react-icons/fa';
import { RiCoinLine } from 'react-icons/ri';

const PaymentGatewayModal = ({ isOpen, onClose, selectedPackage, onPaymentComplete }) => {
    const [cardNum, setCardNum] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');
    const [cardType, setCardType] = useState('unknown');
    
    // States: 'input', 'processing', 'success'
    const [status, setStatus] = useState('input');

    useEffect(() => {
        if (isOpen) {
            setStatus('input');
            setCardNum('');
            setExpiry('');
            setCvc('');
        }
    }, [isOpen]);

    if (!isOpen || !selectedPackage) return null;

    // Simulate Card Type Detection
    const handleCardNumChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 16) val = val.slice(0, 16);
        
        // Simple distinct logic
        if (val.startsWith('4')) setCardType('visa');
        else if (val.startsWith('5')) setCardType('mastercard');
        else if (val.startsWith('3')) setCardType('amex');
        else setCardType('secondary');

        // Formating XXXX XXXX XXXX XXXX
        const formatted = val.replace(/(\d{4})(?=\d)/g, '$1 ');
        setCardNum(formatted);
    };

    const handleExpiryChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length >= 2) {
            // Check month valid
            if (parseInt(val.slice(0, 2)) > 12) val = '12' + val.slice(2);
        }
        if (val.length > 4) val = val.slice(0, 4);
        
        if (val.length > 2) {
            setExpiry(val.slice(0, 2) + '/' + val.slice(2));
        } else {
            setExpiry(val);
        }
    };

    const handleCvcChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 3) val = val.slice(0, 3);
        setCvc(val);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Basic Validation
        if (cardNum.replace(/\s/g, '').length < 16) return alert('Invalid Card Number');
        if (expiry.length < 5) return alert('Invalid Expiry Date');
        if (cvc.length < 3) return alert('Invalid CVC');

        // Start Processing
        setStatus('processing');

        // MOCK DELAY - Simulate network request to Stripe/Payment Provider
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Let the parent (Recharge.jsx) handle the backend call
        // We assume backend call is part of the flow, or we just report success here.
        // Actually best flow: 
        // 1. UI waits 2s. 
        // 2. Call onPaymentComplete(). 
        // 3. If that returns true/success, show Success Screen.
        
        try {
            const success = await onPaymentComplete(selectedPackage);
            if (success) {
                setStatus('success');
                // Close after 2s
                setTimeout(() => {
                    onClose();
                }, 2000);
            } else {
                setStatus('input'); // Revert on failure
                alert('Payment Declined by Bank'); // Mock
            }
        } catch (err) {
            setStatus('input');
            console.error(err);
        }
    };

    const renderCardIcon = () => {
        switch(cardType) {
            case 'visa': return <FaCcVisa color="#1A1F71" />;
            case 'mastercard': return <FaCcMastercard color="#EB001B" />;
            case 'amex': return <FaCcAmex color="#006FCF" />;
            default: return <FaCreditCard />;
        }
    };

    return (
        <div className="payment-modal-overlay">
            <div className="payment-modal-container">
                
                {/* Header */}
                <div className="payment-header">
                    <div className="payment-title">
                        <AiFillLock /> Secure Checkout
                    </div>
                    <div className="payment-subtitle">Powered by Stripe (Test Mode)</div> 
                    <button className="close-btn" onClick={onClose} disabled={status !== 'input'}>
                        <AiOutlineClose size={16}/>
                    </button>
                </div>

                {/* Body Content based on Status */}
                {status === 'input' && (
                    <form className="payment-body" onSubmit={handleSubmit}>
                        
                        {/* Summary */}
                        <div className="order-summary">
                            <div className="summary-item">
                                <span className="summary-label">Recharge</span>
                                <span className="summary-value">
                                    <RiCoinLine className="yellow-coin" /> {selectedPackage.coins} Coins
                                </span>
                            </div>
                            <div className="summary-item" style={{alignItems:'flex-end'}}>
                                <span className="summary-label">Total</span>
                                <span className="summary-value">${selectedPackage.price ? selectedPackage.price.toFixed(2) : '0.00'}</span>
                            </div>
                        </div>

                        {/* Card Number */}
                        <div className="input-group">
                            <label className="input-label">Card Number</label>
                            <div className="card-input-wrapper">
                                <span className="card-icon">{renderCardIcon()}</span>
                                <input 
                                    type="text" 
                                    placeholder="0000 0000 0000 0000" 
                                    className="card-input"
                                    value={cardNum}
                                    onChange={handleCardNumChange}
                                />
                            </div>
                        </div>

                        {/* Expiry & CVC */}
                        <div className="row-inputs">
                            <div className="input-group" style={{flex:1}}>
                                <label className="input-label">Expiry Date</label>
                                <div className="card-input-wrapper">
                                    <input 
                                        type="text" 
                                        placeholder="MM/YY" 
                                        className="card-input"
                                        value={expiry}
                                        onChange={handleExpiryChange}
                                    />
                                </div>
                            </div>
                            <div className="input-group" style={{flex:1}}>
                                <label className="input-label">CVC / CVV</label>
                                <div className="card-input-wrapper">
                                    <input 
                                        type="password" 
                                        placeholder="123" 
                                        className="card-input"
                                        value={cvc}
                                        onChange={handleCvcChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn-pay">
                            Pay ${selectedPackage.price ? selectedPackage.price.toFixed(2) : '0.00'}
                        </button>

                        <div style={{textAlign:'center', marginTop:'15px', color:'#555', fontSize:'0.7rem'}}>
                            <AiFillLock style={{verticalAlign:'middle'}}/> 256-bit SSL Encrypted Payment
                        </div>
                    </form>
                )}

                {/* Processing State */}
                {status === 'processing' && (
                    <div className="processing-overlay">
                        <div className="spinner"></div>
                        <h3 className="payment-title" style={{color:'white'}}>Processing Payment...</h3>
                        <p className="message-text">Please do not close this window.</p>
                    </div>
                )}

                {/* Success State */}
                {status === 'success' && (
                    <div className="success-overlay">
                        <div className="success-icon">
                            <AiFillCheckCircle />
                        </div>
                        <h2 className="success-title">Payment Successful!</h2>
                        <p className="message-text" style={{color:'#ccc'}}>
                            {selectedPackage.coins} Coins added to your wallet.
                        </p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default PaymentGatewayModal;
