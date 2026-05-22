import React from 'react';
import { Calendar, Download, TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, BarChart } from 'lucide-react';

const Dashboard = () => {
  return (
    <>
      <header className="page-header">
        <div className="page-title">
          <h1>Overview</h1>
          <p>Welcome back. Here's what's happening with your store today.</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Calendar size={16} /> Last 30 Days
          </button>
          <button className="btn-secondary">
            <Download size={16} /> Export
          </button>
        </div>
      </header>

      <div className="page-content">
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-title">TOTAL SALES</span>
              <div className="kpi-icon" style={{background: 'var(--primary-light)', color: 'var(--primary-dark)'}}><DollarSign size={18} /></div>
            </div>
            <div className="kpi-value">$124,500</div>
            <div className="kpi-trend trend-up">
              <TrendingUp size={14} /> +12.5% <span className="trend-text">from last month</span>
            </div>
          </div>
          
          <div className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-title">ORDERS</span>
              <div className="kpi-icon" style={{background: '#FFF3E0', color: '#E65100'}}><ShoppingBag size={18} /></div>
            </div>
            <div className="kpi-value">1,204</div>
            <div className="kpi-trend trend-up">
              <TrendingUp size={14} /> +8.2% <span className="trend-text">from last month</span>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-title">CUSTOMERS</span>
              <div className="kpi-icon" style={{background: '#FCE4EC', color: '#C2185B'}}><Users size={18} /></div>
            </div>
            <div className="kpi-value">8,432</div>
            <div className="kpi-trend trend-down">
              <TrendingDown size={14} /> -2.1% <span className="trend-text">from last month</span>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-title">AVG. REVENUE</span>
              <div className="kpi-icon" style={{background: '#E3F2FD', color: '#1565C0'}}><BarChart size={18} /></div>
            </div>
            <div className="kpi-value">$103.40</div>
            <div className="kpi-trend trend-up">
              <TrendingUp size={14} /> +4.3% <span className="trend-text">from last month</span>
            </div>
          </div>
        </div>

        <div className="dashboard-columns">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Recent Orders</h2>
              <a href="/orders" style={{fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)'}}>View All</a>
            </div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>PRODUCT</th>
                    <th>ORDER ID</th>
                    <th>PRICE</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="product-cell">
                        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop" alt="Lounge Chair" className="product-img" />
                        <div>
                          <div className="product-name">Oslo Lounge Chair</div>
                        </div>
                      </div>
                    </td>
                    <td style={{color: 'var(--text-secondary)'}}>#ORD-0921</td>
                    <td style={{fontWeight: 500}}>₱12,500</td>
                    <td><span className="status-pill status-processing">Processing</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="product-cell">
                        <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=100&fit=crop" alt="Sofa" className="product-img" />
                        <div>
                          <div className="product-name">Linen 3-Seater Sofa</div>
                        </div>
                      </div>
                    </td>
                    <td style={{color: 'var(--text-secondary)'}}>#ORD-0920</td>
                    <td style={{fontWeight: 500}}>₱32,500</td>
                    <td><span className="status-pill status-shipped">Shipped</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="product-cell">
                        <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=100&h=100&fit=crop" alt="Dining" className="product-img" />
                        <div>
                          <div className="product-name">Walnut Dining Set</div>
                        </div>
                      </div>
                    </td>
                    <td style={{color: 'var(--text-secondary)'}}>#ORD-0919</td>
                    <td style={{fontWeight: 500}}>₱38,000</td>
                    <td><span className="status-pill status-delivered">Delivered</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="product-cell">
                        <img src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=100&h=100&fit=crop" alt="Side Table" className="product-img" />
                        <div>
                          <div className="product-name">Rattan Side Table</div>
                        </div>
                      </div>
                    </td>
                    <td style={{color: 'var(--text-secondary)'}}>#ORD-0918</td>
                    <td style={{fontWeight: 500}}>₱6,200</td>
                    <td><span className="status-pill status-cancelled">Cancelled</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Top Products</h2>
              <button style={{color: 'var(--text-secondary)'}}>...</button>
            </div>
            <div className="top-products-list">
              <div className="top-product-item">
                <div className="top-product-info">
                  <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop" alt="Lounge Chair" className="product-img" />
                  <div>
                    <div className="product-name">Oslo Lounge Chair</div>
                    <div className="product-category">Living Room</div>
                  </div>
                </div>
                <div className="top-product-sales">
                  <div className="sales-count">124</div>
                  <div className="sales-label">Sales</div>
                </div>
              </div>
              
              <div className="top-product-item">
                <div className="top-product-info">
                  <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=100&fit=crop" alt="Sofa" className="product-img" />
                  <div>
                    <div className="product-name">Linen 3-Seater Sofa</div>
                    <div className="product-category">Living Room</div>
                  </div>
                </div>
                <div className="top-product-sales">
                  <div className="sales-count">98</div>
                  <div className="sales-label">Sales</div>
                </div>
              </div>

              <div className="top-product-item">
                <div className="top-product-info">
                  <img src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=100&h=100&fit=crop" alt="Dining" className="product-img" />
                  <div>
                    <div className="product-name">Walnut Dining Set</div>
                    <div className="product-category">Dining</div>
                  </div>
                </div>
                <div className="top-product-sales">
                  <div className="sales-count">75</div>
                  <div className="sales-label">Sales</div>
                </div>
              </div>

              <div className="top-product-item">
                <div className="top-product-info">
                  <img src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=100&h=100&fit=crop" alt="Side Table" className="product-img" />
                  <div>
                    <div className="product-name">Rattan Side Table</div>
                    <div className="product-category">Accent</div>
                  </div>
                </div>
                <div className="top-product-sales">
                  <div className="sales-count">62</div>
                  <div className="sales-label">Sales</div>
                </div>
              </div>
            </div>
            <button className="btn-secondary" style={{marginTop: '24px', justifyContent: 'center'}}>
              View Full Report
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
