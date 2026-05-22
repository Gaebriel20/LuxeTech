import React from 'react';
import { ArrowLeft } from 'lucide-react';

const MobileCheckout = () => {
  return (
    <div className="checkout-mobile">
      <header className="checkout-header">
        <ArrowLeft size={24} />
        <h1 className="checkout-title">Checkout</h1>
      </header>

      <div className="checkout-section">
        <h2 className="checkout-section-title">Review Item And Shipping</h2>
        
        <div className="item-review-card">
          <img src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop" alt="Airpods Max" className="item-img-large" />
          
          <div>
            <h3 style={{fontSize: 18, fontWeight: 600, marginBottom: 4}}>Airpods- Max</h3>
            <p style={{fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12}}>Color: Pink</p>
            
            <div style={{fontSize: 20, fontWeight: 700, marginBottom: 4}}>$549.00</div>
            <p style={{fontSize: 14, color: 'var(--text-secondary)'}}>Quantity: 01</p>
          </div>
        </div>
      </div>

      <div className="checkout-section" style={{borderBottom: 'none'}}>
        <label style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24}}>
          <input type="checkbox" style={{width: 20, height: 20, accentColor: 'var(--primary-dark)', borderRadius: '50%'}} />
          <span style={{fontSize: 14, fontWeight: 500}}>Returning Customer?</span>
        </label>

        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16}}>
          <h2 className="checkout-section-title" style={{marginBottom: 0}}>Delivery Information</h2>
          <button className="btn-secondary" style={{padding: '6px 16px', borderRadius: 20, fontSize: 12}}>Edit</button>
        </div>

        <div className="delivery-card" style={{marginBottom: 24}}>
          <div className="delivery-name">Wade Warren</div>
          <div className="delivery-address">
            4140 Parker Rd. Allentown, New<br/>
            Mexico 31134<br/>
            +447700960054<br/>
            Warren@mail.com
          </div>
        </div>

        <div className="delivery-card" style={{marginBottom: 24}}>
          <h3 style={{fontSize: 16, fontWeight: 600, marginBottom: 16}}>Order Summary</h3>
          <div style={{position: 'relative', marginBottom: 16}}>
            <input type="text" className="input-field" placeholder="Enter Coupon Code" style={{width: '100%', borderRadius: 24, paddingRight: 120}} />
            <button className="btn-primary" style={{position: 'absolute', right: 0, top: 0, bottom: 0, borderRadius: 24}}>Apply coupon</button>
          </div>
        </div>

        <h2 className="checkout-section-title">Payment Details</h2>
        
        <div className="radio-group" style={{marginBottom: 24}}>
          <label className="radio-option">
            <input type="radio" name="payment" /> Cash on Delivery
          </label>
          <label className="radio-option">
            <input type="radio" name="payment" /> Shopcart Card
          </label>
          <label className="radio-option">
            <input type="radio" name="payment" /> Paypal
          </label>
          <label className="radio-option">
            <input type="radio" name="payment" defaultChecked /> Credit or Debit card
          </label>
        </div>

        <div style={{display: 'flex', gap: 12, marginBottom: 24}}>
          <div style={{width: 40, height: 24, backgroundColor: 'var(--bg-main)', borderRadius: 4}}></div>
          <div style={{width: 40, height: 24, backgroundColor: 'var(--bg-main)', borderRadius: 4}}></div>
          <div style={{width: 40, height: 24, backgroundColor: 'var(--bg-main)', borderRadius: 4}}></div>
        </div>

        <div className="input-group">
          <label>Email*</label>
          <input type="email" className="input-field" placeholder="Type here..." />
        </div>

        <div className="input-group">
          <label>Card Holder Name*</label>
          <input type="text" className="input-field" placeholder="Type here..." />
        </div>

        <div className="input-group">
          <label>Card Number*</label>
          <div style={{position: 'relative'}}>
            <span style={{position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)'}}>💳</span>
            <input type="text" className="input-field" placeholder="0000****1245" style={{width: '100%', paddingLeft: 48}} />
          </div>
        </div>

        <div className="form-row" style={{marginBottom: 32}}>
          <div className="input-group">
            <label>Expiry</label>
            <input type="text" className="input-field" placeholder="MM/YY" />
          </div>
          <div className="input-group">
            <label>CVC</label>
            <input type="text" className="input-field" placeholder="000" />
          </div>
        </div>

        <div style={{paddingTop: 24, borderTop: '1px solid var(--border-color)', marginBottom: 24}}>
          <div className="summary-row">
            <span style={{color: 'var(--text-secondary)'}}>Sub Total</span>
            <span style={{fontWeight: 600}}>$549.00</span>
          </div>
          <div className="summary-row">
            <span style={{color: 'var(--text-secondary)'}}>Tax(10%)</span>
            <span style={{fontWeight: 600}}>$54.90</span>
          </div>
          <div className="summary-row">
            <span style={{color: 'var(--text-secondary)'}}>Coupon Discount</span>
            <span style={{fontWeight: 600}}>-54.90</span>
          </div>
          <div className="summary-row">
            <span style={{color: 'var(--text-secondary)'}}>Shipping Cost</span>
            <span style={{fontWeight: 600}}>-0.00</span>
          </div>
          
          <div className="summary-total">
            <span>Total</span>
            <span>=$494.10</span>
          </div>
        </div>
      </div>

      <div className="fixed-bottom-bar">
        <button className="btn-primary btn-block">Pay $494.10</button>
      </div>
    </div>
  );
};

export default MobileCheckout;
