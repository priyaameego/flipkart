import React, { useState } from 'react';
import type { CartItem } from '../types';
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  ArrowLeft, 
  CreditCard, 
  Truck, 
  Plus, 
  Check, 
  Smartphone, 
  Building2, 
  Banknote,
  PackageCheck,
  ShoppingBag
} from 'lucide-react';

interface CheckoutPageProps {
  items: CartItem[];
  selectedPincode: string;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onBackToShopping: () => void;
  onOrderSuccess: (orderId: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  selectedPincode,
  onUpdateQuantity,
  onRemoveItem,
  onBackToShopping,
  onOrderSuccess
}) => {
  // Active checkout step: 2 = Address, 3 = Summary, 4 = Payment, 5 = Success
  const [activeStep, setActiveStep] = useState<number>(3); // start at order summary or address
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  
  // UPI Form state
  const [upiOption, setUpiOption] = useState<'gpay' | 'phonepe' | 'paytm' | 'id'>('gpay');
  const [upiId, setUpiId] = useState('');
  const [isUpiVerified, setIsUpiVerified] = useState(false);

  // Card Form state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Net banking state
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // Address state
  const [showNewAddressModal, setShowNewAddressModal] = useState(false);
  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
  const [addresses, setAddresses] = useState([
    {
      id: 'addr-1',
      name: 'Priya Sharma',
      phone: '9876543210',
      address: 'Flat 402, 4th Floor, Green Glen Heights, Outer Ring Road, Bellandur',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: selectedPincode || '560103',
      type: 'HOME'
    },
    {
      id: 'addr-2',
      name: 'Priya Sharma',
      phone: '9876543210',
      address: 'Prestige Tech Park, Block B, Marathahalli-Sarjapur Outer Ring Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560103',
      type: 'WORK'
    }
  ]);

  // New address form
  const [newAddrName, setNewAddrName] = useState('');
  const [newAddrPhone, setNewAddrPhone] = useState('');
  const [newAddrPincode, setNewAddrPincode] = useState(selectedPincode || '');
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrCity, setNewAddrCity] = useState('Bengaluru');
  const [newAddrState, setNewAddrState] = useState('Karnataka');
  const [newAddrType, setNewAddrType] = useState<'HOME' | 'WORK'>('HOME');

  // Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState('');

  // Calculate pricing
  const originalTotal = items.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
  const finalTotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountTotal = originalTotal - finalTotal;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrName || !newAddrPhone || !newAddrStreet) return;
    const newAddress = {
      id: `addr-${Date.now()}`,
      name: newAddrName,
      phone: newAddrPhone,
      address: newAddrStreet,
      city: newAddrCity,
      state: newAddrState,
      pincode: newAddrPincode || '560001',
      type: newAddrType
    };
    setAddresses((prev) => [newAddress, ...prev]);
    setSelectedAddressIndex(0);
    setShowNewAddressModal(false);
  };

  const handlePayAndPlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const generatedId = `OD${Math.floor(1000000000 + Math.random() * 9000000000)}`;
      setConfirmedOrderId(generatedId);
      setIsProcessing(false);
      setOrderConfirmed(true);
      onOrderSuccess(generatedId);
    }, 900);
  };

  // IF ORDER IS CONFIRMED -> SHOW CONFIRMATION SCREEN
  if (orderConfirmed) {
    return (
      <div className="min-h-screen bg-[#f1f2f4] py-8 px-4 sm:px-6 select-none font-sans">
        <div className="max-w-3xl mx-auto">
          {/* Success Banner */}
          <div className="bg-white rounded shadow-sm border border-gray-200 overflow-hidden mb-6">
            <div className="bg-emerald-600 text-white p-6 sm:p-8 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-emerald-600 mb-3 shadow-md animate-bounce">
                <Check className="w-10 h-10 stroke-[3]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Order Placed Successfully!</h1>
              <p className="text-emerald-100 text-sm mt-1">
                Thank you for shopping on TrendKart. A confirmation SMS &amp; email have been sent.
              </p>
              <div className="mt-4 bg-emerald-700/60 border border-emerald-500/50 rounded px-4 py-2 text-xs font-mono font-bold">
                Order ID: {confirmedOrderId}
              </div>
            </div>

            {/* Delivery Status Stepper */}
            <div className="p-6 border-b border-gray-100 bg-emerald-50/40">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">
                Delivery Tracker
              </div>
              <div className="relative flex items-center justify-between max-w-lg mx-auto">
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gray-200 z-0" />
                <div className="absolute left-0 w-1/3 top-1/2 -translate-y-1/2 h-1 bg-emerald-600 z-0" />
                
                {/* Step 1 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                    ✓
                  </div>
                  <span className="text-[11px] font-bold text-gray-900 mt-1">Confirmed</span>
                  <span className="text-[10px] text-gray-500">Today</span>
                </div>

                {/* Step 2 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                    ✓
                  </div>
                  <span className="text-[11px] font-bold text-gray-900 mt-1">Packed</span>
                  <span className="text-[10px] text-gray-500">In 2 hours</span>
                </div>

                {/* Step 3 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <span className="text-[11px] font-bold text-gray-600 mt-1">Shipped</span>
                  <span className="text-[10px] text-gray-400">By tonight</span>
                </div>

                {/* Step 4 */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-bold">
                    4
                  </div>
                  <span className="text-[11px] font-bold text-gray-600 mt-1">Delivered</span>
                  <span className="text-[10px] text-emerald-700 font-bold">Tomorrow</span>
                </div>
              </div>
            </div>

            {/* Order Items Summary */}
            <div className="p-6 divide-y divide-gray-150">
              <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                Items In This Order ({totalCount})
              </div>
              {items.map((item) => (
                <div key={item.product.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={item.product.image} 
                      alt={item.product.title}
                      className="w-14 h-14 object-cover rounded border border-gray-200"
                    />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-gray-900 line-clamp-1">
                        {item.product.title}
                      </h4>
                      <div className="text-xs text-gray-500 mt-0.5">
                        Qty: {item.quantity} • {item.product.brand}
                      </div>
                      <div className="text-xs text-emerald-700 font-bold mt-0.5">
                        TrendKart Assured Express Delivery
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-black text-gray-900">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                    <div className="text-[11px] text-gray-400 line-through">
                      ₹{(item.product.originalPrice * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Shipping Details */}
            <div className="p-6 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold text-gray-500 uppercase">Delivery Address:</div>
                <div className="text-xs text-gray-800 font-medium mt-0.5">
                  <strong>{addresses[selectedAddressIndex].name}</strong>, {addresses[selectedAddressIndex].address},{' '}
                  {addresses[selectedAddressIndex].city} - {addresses[selectedAddressIndex].pincode}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">
                  Phone: {addresses[selectedAddressIndex].phone}
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <div className="text-xs text-gray-500 font-semibold">Total Paid:</div>
                <div className="text-xl font-black text-gray-900">
                  ₹{finalTotal.toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 border-t border-gray-200 text-center bg-white flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={onBackToShopping}
                className="px-8 py-3 bg-[#2874f0] hover:bg-blue-700 text-white font-extrabold text-sm rounded uppercase tracking-wider shadow-md transition-all active:scale-95"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CHECKOUT PAGE MAIN VIEW
  return (
    <div className="min-h-screen bg-[#f1f2f4] pb-16 font-sans text-gray-800 select-none">
      
      {/* 1. TrendKart Authentic Checkout Header */}
      <header className="bg-[#2874f0] text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToShopping}
              className="p-1.5 hover:bg-white/10 rounded-full transition-colors flex items-center gap-1 text-xs font-bold text-blue-100 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="flex items-center gap-2 cursor-pointer" onClick={onBackToShopping}>
              <span className="text-xl sm:text-2xl font-black italic tracking-tighter text-white">
                TrendKart
              </span>
              <span className="text-[10px] italic text-amber-300 font-bold hidden sm:inline">
                Explore <span className="text-yellow-400 font-black">Plus✦</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-blue-100">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% Safe &amp; Secure Payments</span>
          </div>
        </div>
      </header>

      {/* 2. Main Checkout Grid (8 cols Steps + 4 cols Price Sidebar) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {items.length === 0 ? (
          <div className="bg-white rounded border border-gray-200 p-12 text-center max-w-lg mx-auto shadow-sm">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-lg font-bold text-gray-800 mb-2">No Items in Checkout</h2>
            <p className="text-xs text-gray-500 mb-6">Your shopping bag is currently empty.</p>
            <button
              onClick={onBackToShopping}
              className="px-6 py-2.5 bg-blue-600 text-white rounded text-xs font-bold uppercase tracking-wider"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left 8 Columns: Step by Step Accordions */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* STEP 1: LOGIN (Completed) */}
              <div className="bg-white rounded border border-gray-200 shadow-2xs p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-700 font-bold text-xs flex items-center justify-center">
                    1
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                        LOGIN
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#2874f0]" />
                    </div>
                    <div className="text-xs font-bold text-gray-900 mt-0.5">
                      Priya Sharma <span className="text-gray-500 font-normal">+91 98765 43210</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveStep(1)}
                  className="text-xs font-bold text-blue-600 border border-gray-200 px-3 py-1 rounded hover:bg-blue-50"
                >
                  CHANGE
                </button>
              </div>

              {/* STEP 2: DELIVERY ADDRESS */}
              <div className="bg-white rounded border border-gray-200 shadow-2xs overflow-hidden">
                <div 
                  onClick={() => setActiveStep(2)}
                  className="bg-white p-4 flex items-center justify-between border-b border-gray-150 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full font-bold text-xs flex items-center justify-center ${activeStep === 2 ? 'bg-[#2874f0] text-white' : 'bg-gray-200 text-gray-700'}`}>
                      2
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                          DELIVERY ADDRESS
                        </span>
                        {activeStep > 2 && <CheckCircle2 className="w-4 h-4 text-[#2874f0]" />}
                      </div>
                      {activeStep !== 2 && (
                        <div className="text-xs text-gray-700 truncate max-w-md mt-0.5 font-medium">
                          <strong>{addresses[selectedAddressIndex].name}</strong>, {addresses[selectedAddressIndex].address.slice(0, 45)}...
                        </div>
                      )}
                    </div>
                  </div>
                  {activeStep !== 2 && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); setActiveStep(2); }}
                      className="text-xs font-bold text-blue-600 border border-gray-200 px-3 py-1 rounded hover:bg-blue-50"
                    >
                      CHANGE
                    </button>
                  )}
                </div>

                {activeStep === 2 && (
                  <div className="p-4 bg-gray-50/50 space-y-3">
                    {addresses.map((addr, idx) => (
                      <div 
                        key={addr.id}
                        onClick={() => setSelectedAddressIndex(idx)}
                        className={`p-3.5 rounded border transition-all cursor-pointer ${
                          selectedAddressIndex === idx
                            ? 'bg-blue-50/30 border-blue-500 shadow-xs'
                            : 'bg-white border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="address_choice"
                            checked={selectedAddressIndex === idx}
                            onChange={() => setSelectedAddressIndex(idx)}
                            className="mt-1 w-4 h-4 text-blue-600 focus:ring-blue-500"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-gray-900">{addr.name}</span>
                              <span className="text-[10px] font-bold bg-gray-200 text-gray-700 px-1.5 py-0.2 rounded uppercase">
                                {addr.type}
                              </span>
                              <span className="text-xs font-semibold text-gray-800">{addr.phone}</span>
                            </div>
                            <p className="text-xs text-gray-600 mt-1">
                              {addr.address}, {addr.city}, {addr.state} - <strong>{addr.pincode}</strong>
                            </p>

                            {selectedAddressIndex === idx && (
                              <button
                                onClick={() => setActiveStep(3)}
                                className="mt-3 px-6 py-2 bg-[#fb641b] hover:bg-[#e05410] text-white text-xs font-extrabold uppercase rounded shadow-xs transition-colors"
                              >
                                DELIVER HERE
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Add New Address Button */}
                    {!showNewAddressModal ? (
                      <button
                        onClick={() => setShowNewAddressModal(true)}
                        className="w-full py-2.5 bg-white border border-dashed border-blue-500 text-blue-600 hover:bg-blue-50/50 rounded text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Plus className="w-4 h-4" /> Add a new address
                      </button>
                    ) : (
                      <form onSubmit={handleAddNewAddress} className="bg-white p-4 rounded border border-gray-300 space-y-3">
                        <div className="text-xs font-bold text-gray-800 uppercase border-b pb-2">
                          Add New Delivery Address
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-[11px] font-bold text-gray-600 block mb-1">Name</label>
                            <input 
                              type="text" 
                              required 
                              placeholder="Full Name"
                              value={newAddrName} 
                              onChange={(e) => setNewAddrName(e.target.value)}
                              className="w-full border border-gray-300 p-2 text-xs rounded focus:outline-none focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-gray-600 block mb-1">10-Digit Mobile Number</label>
                            <input 
                              type="tel" 
                              required 
                              placeholder="9876543210"
                              value={newAddrPhone} 
                              onChange={(e) => setNewAddrPhone(e.target.value)}
                              className="w-full border border-gray-300 p-2 text-xs rounded focus:outline-none focus:border-blue-500"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-gray-600 block mb-1">Address (House No, Building, Street, Area)</label>
                          <textarea 
                            required 
                            rows={2} 
                            placeholder="Complete street address"
                            value={newAddrStreet} 
                            onChange={(e) => setNewAddrStreet(e.target.value)}
                            className="w-full border border-gray-300 p-2 text-xs rounded focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <label className="text-[11px] font-bold text-gray-600 block mb-1">City</label>
                            <input 
                              type="text" 
                              required 
                              value={newAddrCity} 
                              onChange={(e) => setNewAddrCity(e.target.value)}
                              className="w-full border border-gray-300 p-2 text-xs rounded"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-gray-600 block mb-1">State</label>
                            <input 
                              type="text" 
                              required 
                              value={newAddrState} 
                              onChange={(e) => setNewAddrState(e.target.value)}
                              className="w-full border border-gray-300 p-2 text-xs rounded"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-gray-600 block mb-1">Pincode</label>
                            <input 
                              type="text" 
                              required 
                              value={newAddrPincode} 
                              onChange={(e) => setNewAddrPincode(e.target.value)}
                              className="w-full border border-gray-300 p-2 text-xs rounded"
                            />
                          </div>
                        </div>
                        <div className="flex items-center gap-4 pt-1">
                          <label className="text-[11px] font-bold text-gray-600">Address Type:</label>
                          <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                            <input
                              type="radio"
                              name="addrType"
                              checked={newAddrType === 'HOME'}
                              onChange={() => setNewAddrType('HOME')}
                              className="text-blue-600"
                            />
                            <span>Home (All day delivery)</span>
                          </label>
                          <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                            <input
                              type="radio"
                              name="addrType"
                              checked={newAddrType === 'WORK'}
                              onChange={() => setNewAddrType('WORK')}
                              className="text-blue-600"
                            />
                            <span>Work (Delivery between 10 AM - 5 PM)</span>
                          </label>
                        </div>
                        <div className="flex items-center gap-3 pt-2">
                          <button
                            type="submit"
                            className="px-5 py-2 bg-[#fb641b] text-white text-xs font-bold rounded shadow-xs"
                          >
                            Save and Deliver Here
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowNewAddressModal(false)}
                            className="text-xs font-bold text-gray-500 hover:text-gray-800"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}
              </div>

              {/* STEP 3: ORDER SUMMARY */}
              <div className="bg-white rounded border border-gray-200 shadow-2xs overflow-hidden">
                <div 
                  onClick={() => setActiveStep(3)}
                  className="bg-white p-4 flex items-center justify-between border-b border-gray-150 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full font-bold text-xs flex items-center justify-center ${activeStep === 3 ? 'bg-[#2874f0] text-white' : 'bg-gray-200 text-gray-700'}`}>
                      3
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                          ORDER SUMMARY
                        </span>
                        {activeStep > 3 && <CheckCircle2 className="w-4 h-4 text-[#2874f0]" />}
                      </div>
                      {activeStep !== 3 && (
                        <div className="text-xs text-gray-700 mt-0.5 font-medium">
                          {totalCount} Item{totalCount > 1 ? 's' : ''} • Total ₹{finalTotal.toLocaleString('en-IN')}
                        </div>
                      )}
                    </div>
                  </div>
                  {activeStep !== 3 && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); setActiveStep(3); }}
                      className="text-xs font-bold text-blue-600 border border-gray-200 px-3 py-1 rounded hover:bg-blue-50"
                    >
                      CHANGE
                    </button>
                  )}
                </div>

                {activeStep === 3 && (
                  <div className="p-4 divide-y divide-gray-150">
                    {items.map((item) => (
                      <div key={item.product.id} className="py-4 flex flex-col sm:flex-row gap-4">
                        <div className="w-20 h-24 sm:w-24 sm:h-28 flex-shrink-0 bg-gray-50 rounded border border-gray-200 overflow-hidden">
                          <img 
                            src={item.product.image} 
                            alt={item.product.title}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        <div className="flex-1">
                          <h3 className="text-xs sm:text-sm font-bold text-gray-900 line-clamp-2">
                            {item.product.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[11px] text-gray-500">Seller: SuperComNet</span>
                            {item.product.fAssured && (
                              <div className="flex items-center gap-0.5 bg-blue-50 border border-blue-200 px-1 py-0.2 rounded text-[10px] font-black text-[#2874f0]">
                                <span className="italic">f</span>
                                <span className="text-[9px] text-amber-500 font-bold ml-0.5">Assured</span>
                              </div>
                            )}
                          </div>

                          {/* Price */}
                          <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-sm sm:text-base font-black text-gray-900">
                              ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                            <span className="text-xs text-gray-400 line-through">
                              ₹{(item.product.originalPrice * item.quantity).toLocaleString('en-IN')}
                            </span>
                            <span className="text-xs font-bold text-emerald-600">
                              {item.product.discountPercentage}% off
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-gray-600 mt-2">
                            <Truck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                            <span>Delivery by <strong>Tomorrow, 11 AM</strong> | <span className="text-emerald-700 font-bold">FREE</span></span>
                          </div>

                          {/* Quantity & Remove controls */}
                          <div className="flex items-center gap-4 mt-3">
                            <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                className="w-7 h-7 bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-xs"
                              >
                                -
                              </button>
                              <span className="w-8 text-center text-xs font-bold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="w-7 h-7 bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-xs"
                              >
                                +
                              </button>
                            </div>

                            <button
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-xs font-bold text-gray-600 hover:text-red-600 uppercase"
                            >
                              REMOVE
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Order Email Note & Continue Button */}
                    <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-gray-50 -mx-4 -mb-4 p-4 border-t border-gray-200">
                      <div className="text-xs text-gray-600">
                        Order confirmation email will be sent to <strong>priya.sharma@example.com</strong>
                      </div>
                      <button
                        onClick={() => setActiveStep(4)}
                        className="w-full sm:w-auto px-8 py-3 bg-[#fb641b] hover:bg-[#e05410] text-white text-xs font-extrabold uppercase rounded shadow-md tracking-wider transition-colors"
                      >
                        CONTINUE TO PAYMENT
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* STEP 4: PAYMENT OPTIONS */}
              <div className="bg-white rounded border border-gray-200 shadow-2xs overflow-hidden">
                <div 
                  onClick={() => setActiveStep(4)}
                  className="bg-white p-4 flex items-center justify-between border-b border-gray-150 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full font-bold text-xs flex items-center justify-center ${activeStep === 4 ? 'bg-[#2874f0] text-white' : 'bg-gray-200 text-gray-700'}`}>
                      4
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-gray-900">
                      PAYMENT OPTIONS
                    </span>
                  </div>
                </div>

                {activeStep === 4 && (
                  <div className="p-4 space-y-3">
                    
                    {/* Payment Mode 1: UPI */}
                    <div className={`border rounded transition-all ${paymentMethod === 'upi' ? 'border-blue-500 bg-blue-50/20' : 'border-gray-200 bg-white'}`}>
                      <label 
                        onClick={() => setPaymentMethod('upi')}
                        className="p-3.5 flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <input 
                            type="radio" 
                            name="paymode" 
                            checked={paymentMethod === 'upi'} 
                            onChange={() => setPaymentMethod('upi')}
                            className="text-blue-600"
                          />
                          <Smartphone className="w-4 h-4 text-emerald-600" />
                          <span className="text-xs font-bold text-gray-900">UPI (Google Pay / PhonePe / Paytm)</span>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                          Fast &amp; Secure
                        </span>
                      </label>

                      {paymentMethod === 'upi' && (
                        <div className="p-3.5 pt-0 border-t border-gray-150/70 space-y-3">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                            {[
                              { id: 'gpay', label: 'Google Pay' },
                              { id: 'phonepe', label: 'PhonePe' },
                              { id: 'paytm', label: 'Paytm UPI' },
                              { id: 'id', label: 'Enter UPI ID' }
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setUpiOption(opt.id as any)}
                                className={`py-2 px-2 text-xs font-bold rounded border transition-all ${
                                  upiOption === opt.id 
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs' 
                                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>

                          {upiOption === 'id' ? (
                            <div className="flex items-center gap-2 pt-1">
                              <input 
                                type="text"
                                placeholder="e.g. mobile@upi"
                                value={upiId}
                                onChange={(e) => {
                                  setUpiId(e.target.value);
                                  setIsUpiVerified(false);
                                }}
                                className="border border-gray-300 p-2 text-xs rounded flex-1 focus:outline-none focus:border-blue-500"
                              />
                              <button
                                type="button"
                                onClick={() => setIsUpiVerified(Boolean(upiId.includes('@')))}
                                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800 rounded border border-gray-300"
                              >
                                {isUpiVerified ? 'Verified ✓' : 'Verify'}
                              </button>
                            </div>
                          ) : (
                            <div className="p-3 bg-white rounded border border-gray-200 text-xs text-gray-600">
                              You will be redirected to complete payment on <strong>{upiOption.toUpperCase()}</strong>. Keep your UPI PIN ready.
                            </div>
                          )}

                          <button
                            onClick={handlePayAndPlaceOrder}
                            disabled={isProcessing}
                            className="w-full py-3 bg-[#fb641b] hover:bg-[#e05410] text-white text-xs font-extrabold uppercase rounded shadow-md tracking-wider flex items-center justify-center gap-2 transition-colors active:scale-95 cursor-pointer"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            <span>{isProcessing ? 'Processing Payment...' : `PAY ₹${finalTotal.toLocaleString('en-IN')}`}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Payment Mode 2: Credit / Debit Card */}
                    <div className={`border rounded transition-all ${paymentMethod === 'card' ? 'border-blue-500 bg-blue-50/20' : 'border-gray-200 bg-white'}`}>
                      <label 
                        onClick={() => setPaymentMethod('card')}
                        className="p-3.5 flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <input 
                            type="radio" 
                            name="paymode" 
                            checked={paymentMethod === 'card'} 
                            onChange={() => setPaymentMethod('card')}
                            className="text-blue-600"
                          />
                          <CreditCard className="w-4 h-4 text-blue-600" />
                          <span className="text-xs font-bold text-gray-900">Credit / Debit / ATM Card</span>
                        </div>
                        <span className="text-[10px] text-gray-500 font-bold">Visa, Mastercard, RuPay</span>
                      </label>

                      {paymentMethod === 'card' && (
                        <div className="p-3.5 pt-0 border-t border-gray-150/70 space-y-3">
                          <div>
                            <label className="text-[11px] font-bold text-gray-600 block mb-1">Card Number</label>
                            <input 
                              type="text"
                              maxLength={19}
                              placeholder="XXXX XXXX XXXX XXXX"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              className="w-full border border-gray-300 p-2 text-xs rounded font-mono focus:outline-none focus:border-blue-500"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-bold text-gray-600 block mb-1">Valid Thru (MM/YY)</label>
                              <input 
                                type="text"
                                maxLength={5}
                                placeholder="MM/YY"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value)}
                                className="w-full border border-gray-300 p-2 text-xs rounded font-mono"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-bold text-gray-600 block mb-1">CVV</label>
                              <input 
                                type="password"
                                maxLength={3}
                                placeholder="•••"
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value)}
                                className="w-full border border-gray-300 p-2 text-xs rounded font-mono"
                              />
                            </div>
                          </div>

                          <button
                            onClick={handlePayAndPlaceOrder}
                            disabled={isProcessing}
                            className="w-full py-3 bg-[#fb641b] hover:bg-[#e05410] text-white text-xs font-extrabold uppercase rounded shadow-md tracking-wider flex items-center justify-center gap-2 transition-colors active:scale-95 cursor-pointer"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            <span>{isProcessing ? 'Connecting Bank...' : `PAY ₹${finalTotal.toLocaleString('en-IN')}`}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Payment Mode 3: Net Banking */}
                    <div className={`border rounded transition-all ${paymentMethod === 'netbanking' ? 'border-blue-500 bg-blue-50/20' : 'border-gray-200 bg-white'}`}>
                      <label 
                        onClick={() => setPaymentMethod('netbanking')}
                        className="p-3.5 flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <input 
                            type="radio" 
                            name="paymode" 
                            checked={paymentMethod === 'netbanking'} 
                            onChange={() => setPaymentMethod('netbanking')}
                            className="text-blue-600"
                          />
                          <Building2 className="w-4 h-4 text-purple-600" />
                          <span className="text-xs font-bold text-gray-900">Net Banking</span>
                        </div>
                      </label>

                      {paymentMethod === 'netbanking' && (
                        <div className="p-3.5 pt-0 border-t border-gray-150/70 space-y-3">
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                            {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Bank'].map((b) => (
                              <button
                                key={b}
                                type="button"
                                onClick={() => setSelectedBank(b)}
                                className={`py-2 px-2 text-xs font-bold rounded border text-center transition-all ${
                                  selectedBank === b 
                                    ? 'bg-blue-600 text-white border-blue-600' 
                                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                                }`}
                              >
                                {b}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={handlePayAndPlaceOrder}
                            disabled={isProcessing}
                            className="w-full py-3 bg-[#fb641b] hover:bg-[#e05410] text-white text-xs font-extrabold uppercase rounded shadow-md tracking-wider flex items-center justify-center gap-2 transition-colors active:scale-95 cursor-pointer"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            <span>{isProcessing ? 'Redirecting to Net Banking...' : `PAY VIA ${selectedBank.toUpperCase()}`}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Payment Mode 4: Cash on Delivery */}
                    <div className={`border rounded transition-all ${paymentMethod === 'cod' ? 'border-blue-500 bg-blue-50/20' : 'border-gray-200 bg-white'}`}>
                      <label 
                        onClick={() => setPaymentMethod('cod')}
                        className="p-3.5 flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <input 
                            type="radio" 
                            name="paymode" 
                            checked={paymentMethod === 'cod'} 
                            onChange={() => setPaymentMethod('cod')}
                            className="text-blue-600"
                          />
                          <Banknote className="w-4 h-4 text-emerald-700" />
                          <span className="text-xs font-bold text-gray-900">Cash on Delivery</span>
                        </div>
                        <span className="text-[10px] text-gray-500 font-medium">Cash/UPI at Doorstep</span>
                      </label>

                      {paymentMethod === 'cod' && (
                        <div className="p-3.5 pt-0 border-t border-gray-150/70 space-y-3">
                          <p className="text-xs text-gray-600 pt-1">
                            Pay via Cash or UPI QR Code directly to delivery agent upon receiving your order.
                          </p>
                          <button
                            onClick={handlePayAndPlaceOrder}
                            disabled={isProcessing}
                            className="w-full py-3 bg-[#fb641b] hover:bg-[#e05410] text-white text-xs font-extrabold uppercase rounded shadow-md tracking-wider flex items-center justify-center gap-2 transition-colors active:scale-95 cursor-pointer"
                          >
                            <PackageCheck className="w-4 h-4" />
                            <span>{isProcessing ? 'Confirming Order...' : 'CONFIRM & PLACE ORDER'}</span>
                          </button>
                        </div>
                      )}
                    </div>

                  </div>
                )}
              </div>

            </div>

            {/* Right 4 Columns: Price Details Sticky Sidebar */}
            <div className="lg:col-span-4 sticky top-20">
              <div className="bg-white rounded border border-gray-200 shadow-2xs overflow-hidden">
                <div className="p-4 border-b border-gray-150">
                  <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
                    PRICE DETAILS
                  </h3>
                </div>

                <div className="p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between text-gray-800">
                    <span>Price ({totalCount} item{totalCount > 1 ? 's' : ''})</span>
                    <span className="font-semibold">₹{originalTotal.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex items-center justify-between text-gray-800">
                    <span>Discount</span>
                    <span className="font-bold text-emerald-600">-₹{discountTotal.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex items-center justify-between text-gray-800">
                    <span>Delivery Charges</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-400 line-through">₹40</span>
                      <span className="font-bold text-emerald-600">FREE</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-gray-800">
                    <span>Packaging &amp; Handling</span>
                    <span className="font-bold text-emerald-600">FREE</span>
                  </div>

                  <div className="pt-3 border-t border-dashed border-gray-200 flex items-center justify-between text-sm sm:text-base font-black text-gray-900">
                    <span>Total Payable</span>
                    <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Savings celebration banner */}
                <div className="p-3 bg-emerald-50 border-t border-emerald-150 text-center">
                  <span className="text-xs font-extrabold text-emerald-700">
                    You will save ₹{discountTotal.toLocaleString('en-IN')} on this order
                  </span>
                </div>
              </div>

              {/* Safe & Secure Guarantee Note */}
              <div className="mt-4 p-4 flex items-center gap-3 text-xs text-gray-500 bg-white rounded border border-gray-200">
                <ShieldCheck className="w-8 h-8 text-gray-400 flex-shrink-0" />
                <span className="leading-snug">
                  Safe and Secure Payments. Easy returns. 100% Authentic products directly from brands.
                </span>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
