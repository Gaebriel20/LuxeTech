import React, { useState } from 'react';
import { Download, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const Orders = () => {
  const [activeTab, setActiveTab] = useState('All Orders');
  
  return (
    <>
      <header className="page-header">
        <div className="page-title">
          <h1>Manage Orders</h1>
          <p>View and process customer orders.</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Download size={16} /> Export
          </button>
          <button className="btn-primary">
            + New Order
          </button>
        </div>
      </header>

      <div className="page-content">
        <div className="card">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24}}>
            <div className="tabs">
              {['All Orders', 'Processing', 'Shipped', 'Cancelled'].map(tab => (
                <div 
                  key={tab} 
                  className={`tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </div>
              ))}
            </div>
            
            <div className="search-bar">
              <Search size={16} color="var(--text-secondary)" />
              <input type="text" placeholder="Search order ID, customer..." />
            </div>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ORDER ID</th>
                  <th>CUSTOMER</th>
                  <th>DATE</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{color: 'var(--text-secondary)'}}>#ORD-9021</td>
                  <td>
                    <div className="product-cell">
                      <img src="https://ui-avatars.com/api/?name=Elena+Rodriguez&background=random" alt="Elena" className="product-img" style={{borderRadius: '50%'}} />
                      <div>
                        <div className="product-name">Elena Rodriguez</div>
                        <div className="product-category">elena.r@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td>Oct 24, 2023</td>
                  <td style={{fontWeight: 500}}>$1,250.00</td>
                  <td><span className="status-pill status-processing">Processing</span></td>
                </tr>
                <tr>
                  <td style={{color: 'var(--text-secondary)'}}>#ORD-9020</td>
                  <td>
                    <div className="product-cell">
                      <img src="https://ui-avatars.com/api/?name=Marcus+Johnson&background=random" alt="Marcus" className="product-img" style={{borderRadius: '50%'}} />
                      <div>
                        <div className="product-name">Marcus Johnson</div>
                        <div className="product-category">mjohnson@company.com</div>
                      </div>
                    </div>
                  </td>
                  <td>Oct 23, 2023</td>
                  <td style={{fontWeight: 500}}>$345.50</td>
                  <td><span className="status-pill status-shipped">Shipped</span></td>
                </tr>
                <tr>
                  <td style={{color: 'var(--text-secondary)'}}>#ORD-9019</td>
                  <td>
                    <div className="product-cell">
                      <img src="https://ui-avatars.com/api/?name=David+Chen&background=random" alt="David" className="product-img" style={{borderRadius: '50%'}} />
                      <div>
                        <div className="product-name">David Chen</div>
                        <div className="product-category">david.c@startup.io</div>
                      </div>
                    </div>
                  </td>
                  <td>Oct 21, 2023</td>
                  <td style={{fontWeight: 500}}>$2,890.00</td>
                  <td><span className="status-pill status-shipped">Shipped</span></td>
                </tr>
                <tr>
                  <td style={{color: 'var(--text-secondary)'}}>#ORD-9018</td>
                  <td>
                    <div className="product-cell">
                      <img src="https://ui-avatars.com/api/?name=Sarah+Williams&background=random" alt="Sarah" className="product-img" style={{borderRadius: '50%'}} />
                      <div>
                        <div className="product-name">Sarah Williams</div>
                        <div className="product-category">sarah.w@email.com</div>
                      </div>
                    </div>
                  </td>
                  <td>Oct 20, 2023</td>
                  <td style={{fontWeight: 500}}>$85.00</td>
                  <td><span className="status-pill status-cancelled">Cancelled</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--border-color)'}}>
            <div style={{fontSize: 14, color: 'var(--text-secondary)'}}>
              Showing 1 to 4 of 48 entries
            </div>
            <div style={{display: 'flex', gap: 8}}>
              <button style={{width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', borderRadius: '50%', background: 'white'}}><ChevronLeft size={16} /></button>
              <button style={{width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', borderRadius: '50%', background: 'var(--primary-dark)', color: 'white'}}>1</button>
              <button style={{width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', borderRadius: '50%', background: 'white'}}>2</button>
              <button style={{width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', borderRadius: '50%', background: 'white'}}>3</button>
              <button style={{width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', borderRadius: '50%', background: 'white'}}><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Orders;
