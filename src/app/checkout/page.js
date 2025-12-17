// app/checkout/page.js
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { createOrder } from '../lib/supabase';
import { ShoppingBag, CreditCard, Smartphone, MapPin, Mail, Phone, User, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
	const { user } = useAuth();
	const { cartItems, cartTotal, clearCart } = useCart();
	const router = useRouter();

	const [paymentMethod, setPaymentMethod] = useState(null);
	const [showTelebirrQR, setShowTelebirrQR] = useState(false);
	const [showCardForm, setShowCardForm] = useState(false);

	const [processing, setProcessing] = useState(false);
	const [orderSuccess, setOrderSuccess] = useState(false);
	const [orderId, setOrderId] = useState(null);
	const [verifying, setVerifying] = useState(false);

	// Form data
	const [formData, setFormData] = useState({
		fullName: '',
		email: user?.email || '',
		phone: '',
		address: '',
		city: '',
		region: '',
	});

	// Card form data
	const [cardData, setCardData] = useState({
		cardNumber: '',
		cardName: '',
		expiryDate: '',
		cvv: '',
	});

	useEffect(() => {
		// Redirect if not logged in
		if (!user) {
			router.push('/');
			return;
		}

		// Redirect if cart is empty
		if (cartItems.length === 0) {
			router.push('/');
			return;
		}

		// Pre-fill user data if available
		if (user?.user_metadata?.full_name) {
			setFormData(prev => ({
				...prev,
				fullName: user.user_metadata.full_name
			}));
		}
	}, [user, cartItems, router]);

	const shipping = 0; // Free shipping
	const total = cartTotal + shipping;

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({
			...prev,
			[name]: value
		}));
	};

	const handleCardInputChange = (e) => {
		const { name, value } = e.target;
		setCardData(prev => ({
			...prev,
			[name]: value
		}));
	};

	const handlePaymentSelect = (method) => {
		setPaymentMethod(method);
		if (method === 'telebirr') {
			setShowTelebirrQR(true);
			setShowCardForm(false);
		} else if (method === 'card') {
			setShowCardForm(true);
			setShowTelebirrQR(false);
		}
	};

	const handleSubmitOrder = (e) => {
		e.preventDefault();
		// Validate form
		if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.city) {
			alert('Please fill in all required fields');
			return;
		}

		if (!paymentMethod) {
			alert('Please select a payment method');
			return;
		}

		if (paymentMethod === 'card') {
			if (!cardData.cardNumber || !cardData.cardName || !cardData.expiryDate || !cardData.cvv) {
				alert('Please fill in all card details');
				return;
			}
		}


		// Create order in Supabase
		(async () => {
			setProcessing(true);
			try {
				const { data, error } = await createOrder(user?.id, cartItems, total);
				if (error) {
					console.error('createOrder error', error);
					alert('Failed to place order. Please try again.');
					setProcessing(false);
					return;
				}

				// Send confirmation email (best-effort)
				try {
					await fetch('/api/send-email', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify({
							template: 'orderConfirmation',
							data: {
								name: formData.fullName,
								orderId: Array.isArray(data) && data[0]?.id ? data[0].id : null,
								items: cartItems,
								total,
							},
							to: formData.email,
						}),
					})
				} catch (e) {
					console.warn('Failed to send order confirmation email', e)
				}

				// Clear cart and show confirmation
				clearCart();
				const newOrderId = Array.isArray(data) && data[0]?.id ? data[0].id : (data?.id || null);
				setOrderId(newOrderId);
				setOrderSuccess(true);
				setVerifying(true);
				setProcessing(false);
				// show quick popup informing user verification is in progress
				try { window.alert('Your order is being verified. You will receive a confirmation email when verification completes.'); } catch (e) {}
				// Optional: redirect after a short delay
				setTimeout(() => router.push('/'), 6000);
			} catch (err) {
				console.error('order flow error', err);
				const message = err?.message || (typeof err === 'string' ? err : JSON.stringify(err));
				setProcessing(false);
				alert(`An unexpected error occurred: ${message}. Please try again.`);
			}
		})();
	};

	if (!user || cartItems.length === 0) {
		return null;
	}

	if (orderSuccess) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
				<div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center">
					<div className="inline-block p-4 bg-green-100 rounded-full mb-4">
						<svg className="w-12 h-12 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor">
							<path d="M20 6L9 17l-5-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					</div>
					<h2 className="text-2xl font-bold text-slate-800 mb-2">Order Placed!</h2>
					<p className="text-slate-600 mb-4">Your order has been received. We've sent a confirmation to your email.</p>
					{verifying && (
						<div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md text-sm text-yellow-800">
							Verification in progress — we will update you by email.
						</div>
					)}
					{orderId && <p className="text-sm text-slate-500 mb-4">Order ID: <span className="font-medium">{orderId}</span></p>}
					<button
						className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
						onClick={() => router.push('/')}
					>
						Continue Shopping
					</button>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 py-8">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Back Button */}
				<Link
							href="/"
							className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 mb-6 font-medium"
						>
					<ArrowLeft className="w-5 h-5" />
					Continue Shopping
				</Link>

				{/* Header */}
				<div className="mb-8">
					<h1 className="text-3xl font-bold text-slate-800 mb-2">Checkout</h1>
					<p className="text-slate-600">Complete your order</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Main Form Section */}
					<div className="lg:col-span-2">
						<form onSubmit={handleSubmitOrder} className="space-y-6">
							{/* Customer Information */}
							<div className="bg-white rounded-2xl shadow-lg p-6">
								<h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
									<User className="w-5 h-5 text-green-600" />
									Customer Information
								</h2>

								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<div>
										<label className="block text-sm font-medium text-slate-700 mb-2">
											Full Name *
										</label>
										<input
											type="text"
											name="fullName"
											value={formData.fullName}
											onChange={handleInputChange}
											required
														className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-slate-800"
											placeholder="John Doe"
										/>
									</div>

									<div>
										<label className="block text-sm font-medium text-slate-700 mb-2">
											Email Address *
										</label>
										<input
											type="email"
											name="email"
											value={formData.email}
											onChange={handleInputChange}
											required
														className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-slate-800"
											placeholder="you@example.com"
										/>
									</div>

									<div>
										<label className="block text-sm font-medium text-slate-700 mb-2">
											Phone Number *
										</label>
										<input
											type="tel"
											name="phone"
											value={formData.phone}
											onChange={handleInputChange}
											required
														className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-slate-800"
											placeholder="+251 912 345 678"
										/>
									</div>

									<div>
										<label className="block text-sm font-medium text-slate-700 mb-2">
											City *
										</label>
										<input
											type="text"
											name="city"
											value={formData.city}
											onChange={handleInputChange}
											required
														className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-slate-800"
											placeholder="Addis Ababa"
										/>
									</div>

									<div className="md:col-span-2">
										<label className="block text-sm font-medium text-slate-700 mb-2">
											Delivery Address *
										</label>
										<textarea
											name="address"
											value={formData.address}
											onChange={handleInputChange}
											required
											rows="3"
											className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none text-slate-800"
											placeholder="Street address, building, apartment, etc."
										/>
									</div>

									<div>
										<label className="block text-sm font-medium text-slate-700 mb-2">
											Region/State
										</label>
										<input
											type="text"
											name="region"
											value={formData.region}
											onChange={handleInputChange}
													className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-slate-800"
											placeholder="Addis Ababa"
										/>
									</div>
								</div>
							</div>

							{/* Payment Method */}
							<div className="bg-white rounded-2xl shadow-lg p-6">
								<h2 className="text-xl font-bold text-slate-800 mb-4">Payment Method</h2>

								<div className="space-y-3 mb-6">
									{/* Telebirr Option */}
									<button
										type="button"
										onClick={() => handlePaymentSelect('telebirr')}
										className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between ${paymentMethod === 'telebirr'
											? 'border-green-600 bg-green-50'
											: 'border-slate-200 hover:border-green-300'
											}`}
									>
										<div className="flex items-center gap-3">
											<div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
												<Smartphone className="w-6 h-6 text-orange-600" />
											</div>
											<div className="text-left">
												<p className="font-semibold text-slate-800">Telebirr</p>
												<p className="text-sm text-slate-600">Pay with QR code</p>
											</div>
										</div>
										{paymentMethod === 'telebirr' ? (
											<ChevronUp className="w-5 h-5 text-green-600" />
										) : (
											<ChevronDown className="w-5 h-5 text-slate-400" />
										)}
									</button>

									{/* Telebirr QR Code */}
									{showTelebirrQR && (
										<div className="p-6 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl border border-orange-200">
											<div className="text-center">
												<p className="text-sm text-slate-600 mb-4">Scan this QR code with Telebirr app</p>
												<div className="inline-block p-6 bg-white rounded-xl shadow-lg">
													{/* QR Code Image */}
													<img 
														src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg"
														alt="Telebirr Payment QR Code"
														className="w-48 h-48 rounded-lg"
														loading="lazy"
													/>
												</div>
												<p className="text-lg font-bold text-slate-800 mt-4">
													Amount: {total.toFixed(2)} Birr
												</p>
												<p className="text-xs text-slate-500 mt-2">
													Demo QR Code - Not functional
												</p>
											</div>
										</div>
									)}

									{/* Credit Card Option */}
									<button
										type="button"
										onClick={() => handlePaymentSelect('card')}
										className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between ${paymentMethod === 'card'
											? 'border-green-600 bg-green-50'
											: 'border-slate-200 hover:border-green-300'
											}`}
									>
										<div className="flex items-center gap-3">
											<div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
												<CreditCard className="w-6 h-6 text-green-600" />
											</div>
											<div className="text-left">
												<p className="font-semibold text-slate-800">Credit/Debit Card</p>
												<p className="text-sm text-slate-600">Visa, Mastercard, etc.</p>
											</div>
										</div>
										{paymentMethod === 'card' ? (
											<ChevronUp className="w-5 h-5 text-green-600" />
										) : (
											<ChevronDown className="w-5 h-5 text-slate-400" />
										)}
									</button>

									{/* Card Form */}
									{showCardForm && (
										<div className="p-6 bg-green-50 rounded-xl border border-green-200 space-y-4">
											<div>
												<label className="block text-sm font-medium text-slate-700 mb-2">
													Card Number
												</label>
												<input
													type="text"
													name="cardNumber"
													value={cardData.cardNumber}
													onChange={handleCardInputChange}
													placeholder="1234 5678 9012 3456"
													maxLength="19"
													className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
													className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-slate-800"
												/>
											</div>

											<div>
												<label className="block text-sm font-medium text-slate-700 mb-2">
													Cardholder Name
												</label>
												<input
													type="text"
													name="cardName"
													value={cardData.cardName}
													onChange={handleCardInputChange}
													placeholder="John Doe"
													className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-slate-800"
												/>
											</div>

											<div className="grid grid-cols-2 gap-4">
												<div>
													<label className="block text-sm font-medium text-slate-700 mb-2">
														Expiry Date
													</label>
													<input
														type="text"
														name="expiryDate"
														value={cardData.expiryDate}
														onChange={handleCardInputChange}
														placeholder="MM/YY"
														maxLength="5"
														className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-slate-800"
													/>
												</div>

												<div>
													<label className="block text-sm font-medium text-slate-700 mb-2">
														CVV
													</label>
													<input
														type="text"
														name="cvv"
														value={cardData.cvv}
														onChange={handleCardInputChange}
														placeholder="123"
														maxLength="4"
														className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-slate-800"
													/>
												</div>
											</div>
										</div>
									)}
								</div>
							</div>

							{/* Submit Button */}
							<button
								type="submit"
								className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-colors shadow-lg"
							>
								Place Order - {total.toFixed(2)} Birr
							</button>
						</form>
					</div>

					{/* Order Summary Sidebar */}
					<div className="lg:col-span-1">
						<div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
							<h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
								<ShoppingBag className="w-5 h-5 text-green-600" />
								Order Summary
							</h2>

							{/* Cart Items */}
							<div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
								{cartItems.map((item) => (
									<div key={item.id} className="flex gap-3 pb-4 border-b border-slate-200">
										<div className="flex-1">
											<h3 className="font-semibold text-slate-800">{item.name}</h3>
											<p className="text-sm text-slate-600">{item.unit}</p>
											<p className="text-sm text-slate-600">Qty: {item.quantity}</p>
										</div>
										<div className="text-right">
											<p className="font-bold text-slate-800">
												{(item.price * item.quantity).toFixed(2)} Birr
											</p>
										</div>
									</div>
								))}
							</div>

							{/* Totals */}
							<div className="space-y-3 pt-4 border-t border-slate-200">
								<div className="flex justify-between text-slate-600">
									<span>Subtotal:</span>
									<span className="font-semibold">{cartTotal.toFixed(2)} Birr</span>
								</div>
								<div className="flex justify-between text-slate-600">
									<span>Shipping:</span>
									<span className="font-semibold text-green-600">Free</span>
								</div>
								<div className="flex justify-between text-lg font-bold text-slate-800 pt-3 border-t border-slate-300">
									<span>Total:</span>
									<span className="text-green-600">{total.toFixed(2)} Birr</span>
								</div>
							</div>

							{/* Security Badge */}
							<div className="mt-6 p-3 bg-green-50 rounded-lg border border-green-200">
								<p className="text-xs text-green-800 text-center flex items-center justify-center gap-2">
									<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 1l6 3v5c0 5-3 9-6 10-3-1-6-5-6-10V4l6-3z" clipRule="evenodd" />
									</svg>
									Secure Checkout
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

