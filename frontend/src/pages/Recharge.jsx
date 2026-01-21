import React, { useState, useEffect } from 'react';
import './Recharge.css';
import TopNavbar from '../components/TopNavbar';
import LeftSidebar from '../components/LeftSidebar';
import PaymentGatewayModal from '../components/PaymentGatewayModal';
import { AiOutlineCheckCircle, AiFillCreditCard, AiOutlineRight, AiOutlineInfoCircle, AiOutlineClose, AiOutlineArrowLeft } from 'react-icons/ai';
import { RiCoinLine } from 'react-icons/ri';
import { BsPaypal, BsCreditCard2Front, BsApple } from 'react-icons/bs';
import { FaGooglePay, FaCcVisa, FaCcMastercard, FaBarcode } from 'react-icons/fa';
import axios from '../axios';

function Recharge() {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [showRedeemModal, setShowRedeemModal] = useState(false);
    const [redeemCode, setRedeemCode] = useState('');
    
    // Payment Modal State
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedPackageForPayment, setSelectedPackageForPayment] = useState(null);

    // Data from Backend
    const [coinPackages, setCoinPackages] = useState([]);
    const [userBalance, setUserBalance] = useState(0);
    const [userAvatar, setUserAvatar] = useState('');
    const [userName, setUserName] = useState('');

    useEffect(() => {
        async function fetchWalletData() {
             try {
                 // 1. Get Coin Packages
                 const pkgRes = await axios.get('/v1/wallet/packages');
                 setCoinPackages(pkgRes.data);
                 if (pkgRes.data.length > 0) setSelectedAmount(pkgRes.data[0].coins);

                 // 2. Get User Balance
                 const userRes = await axios.get('/v1/auth/me');
                 setUserBalance(userRes.data.coins || 0);
                 setUserAvatar(userRes.data.avatar || 'https://i.pravatar.cc/150?u=user');
                 setUserName(userRes.data.name || 'User');

             } catch (error) {
                 console.error("Failed to fetch wallet data", error);
             }
        }
        fetchWalletData();
    }, []);

    const handleRechargeClick = () => {
        if (!selectedAmount || selectedAmount === 'Custom') return;

        // Find package ID
        const pkg = coinPackages.find(p => p.coins === selectedAmount);
        if (!pkg) return;
        
        setSelectedPackageForPayment(pkg);
        setShowPaymentModal(true);
    };

    const processPayment = async (pkg) => {
        try {
            const { data } = await axios.post('/v1/wallet/recharge', {
                packageId: pkg.id
            });
            
            if (data.success) {
                setUserBalance(data.newBalance);
                return true; // Signal success to modal
            }
            return false;
        } catch (error) {
            console.error("Recharge failed", error);
            // alert("Recharge failed. Please try again.");
            return false;
        }
    };

    const handleRedeem = async (e) => {
        e.preventDefault();
        if (!redeemCode || redeemCode.trim() === '') {
            alert("Please enter a code");
            return;
        }

        try {
            const { data } = await axios.post('/v1/wallet/redeem', {
                code: redeemCode.trim()
            });

            if (data.success) {
                setUserBalance(data.newBalance);
                alert(data.message);
                setShowRedeemModal(false);
                setRedeemCode('');
            }
        } catch (error) {
            console.error("Redeem failed", error);
            alert(error.response?.data?.message || "Failed to redeem code");
        }
    }

    return (
        <div className="recharge-page">
            <TopNavbar />
            
            {/* Payment Modal Integration */}
            <PaymentGatewayModal 
                isOpen={showPaymentModal}
                onClose={() => setShowPaymentModal(false)}
                selectedPackage={selectedPackageForPayment}
                onPaymentComplete={processPayment}
            />

            <div className="recharge-container">
                <LeftSidebar />
                
                <div className="recharge-main-wrapper">
                    <div className="recharge-card-layout">
                        
                        {/* Header Row */}
                        <div className="recharge-header-row">
                            <h1>Get Coins</h1>
                            <div className="transaction-history-link">View transaction history</div>
                        </div>

                        {/* User & Redeem Section */}
                        <div className="user-redeem-row">
                            <div className="user-info-lite">
                                <img src={userAvatar} alt="User" className="user-lite-avatar" />
                                <div className="user-lite-text">
                                    <div className="user-lite-name">{userName}</div>
                                    <div className="user-lite-coin"><RiCoinLine color="gold"/> {userBalance}</div>
                                </div>
                            </div>
                            <div className="redeem-box" onClick={() => setShowRedeemModal(true)}>
                                <div className="redeem-text">
                                    <span className="redeem-title">Redeem gift card</span>
                                    <span className="redeem-desc">Enter code</span>
                                </div>
                                <AiOutlineRight className="redeem-arrow"/>
                            </div>
                        </div>

                        {/* Savings Banner */}
                        <div className="savings-banner">
                            <span className="savings-highlight">Recharge:</span> Save around 25% with a lower third-party service fee. <AiOutlineInfoCircle className="info-icon"/>
                        </div>

                        {/* Coins Grid */}
                        <div className="coins-grid-4col">
                            {coinPackages.map((pkg, idx) => (
                                <div 
                                    key={idx} 
                                    className={`coin-option-card ${selectedAmount === pkg.coins ? 'selected' : ''}`}
                                    onClick={() => setSelectedAmount(pkg.coins)}
                                >
                                    <div className="coin-val-row">
                                        <RiCoinLine className="coin-icon-yellow" />
                                        <span className="coin-val-text">{pkg.coins}</span>
                                    </div>
                                    <div className="coin-cost-text">
                                        {pkg.price ? `$${pkg.price.toFixed(2)}` : 'Large amount'}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer Section (Payment + Total) */}
                        <div className="recharge-footer-section">
                            <div className="payment-methods-row">
                                <span className="footer-label">Payment methods</span>
                                <div className="payment-icons-list">
                                    <FaCcVisa size={22} color="#fff"/>
                                    <FaCcMastercard size={22} color="#fff"/>
                                    <BsPaypal size={20} color="#00457C"/>
                                    <FaGooglePay size={32} color="#fff" style={{marginLeft: -5}}/>
                                </div>
                            </div>

                            <div className="total-row">
                                <span className="footer-label">Total</span>
                                <span className="footer-total-price">
                                    {selectedAmount === 'Custom' ? '--' : `$${(coinPackages.find(c => c.coins === selectedAmount)?.price || 0).toFixed(2)}`}
                                </span>
                            </div>

                            <button className="btn-recharge-large" onClick={handleRechargeClick}>
                                Recharge
                            </button>
                        </div>
                    </div>

                    <div className="recharge-help-float">
                        <div className="help-bubble">Feedback and help</div>
                        <div className="help-icon-circle"><AiOutlineInfoCircle size={20}/></div>
                    </div>

                    {/* REDEEM MODAL */}
                    {showRedeemModal && (
                        <div className="redeem-modal-overlay">
                            <div className="redeem-modal-content">
                                <button className="redeem-close-btn" onClick={() => setShowRedeemModal(false)}>
                                    <AiOutlineArrowLeft size={18} /> {/* Arrow back as per SS, or standard close */}
                                </button>
                                
                                <div className="redeem-modal-body">
                                    <div className="redeem-card-graphic">
                                        <div className="card-graphic-track">**** **** **** ****</div>
                                        <div className="card-graphic-bar"><FaBarcode size={40} opacity={0.3}/></div>
                                    </div>
                                    
                                    <h2 className="redeem-modal-title">Redeem gift card</h2>
                                    <p className="redeem-modal-subtitle">
                                        Enter the 16-digit code to get Coins. Your current Coin balance: <span className="coin-inline"><RiCoinLine color="gold"/> {userBalance}</span>.
                                    </p>
                                    <div className="redeem-history-link">View transaction history &gt;</div>
                                    
                                    <input 
                                        type="text" 
                                        className="redeem-input" 
                                        placeholder="ENTER CODE (e.g. TIKTOK100)" 
                                        value={redeemCode}
                                        onChange={(e) => setRedeemCode(e.target.value)}
                                    />
                                    
                                    <p className="redeem-terms">
                                       By tapping "Redeem", you agree to the <span className="link-text">Gift Card Policy</span> request 
                                       the immediate credit of Coins to your account. You acknowledge 
                                       that you will lose any statutory right of withdrawal that you may 
                                       have and confirm that you live in France.
                                    </p>
                                    
                                    <button className="btn-redeem-submit" onClick={handleRedeem}>Redeem</button>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Recharge;
