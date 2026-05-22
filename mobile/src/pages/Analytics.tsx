import React from 'react';
import { Calendar, Download, TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Tag, ArrowRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: '1', value: 3000 },
  { name: '4', value: 4500 },
  { name: '7', value: 4000 },
  { name: '10', value: 6000 },
  { name: '13', value: 5500 },
  { name: '16', value: 7500 },
  { name: '19', value: 6500 },
  { name: '22', value: 8500 },
  { name: '25', value: 8000 },
  { name: '28', value: 10500 },
];

const pieData = [
  { name: 'Living Room', value: 45 },
  { name: 'Furniture', value: 25 },
  { name: 'Apparel', value: 15 },
  { name: 'Accessories', value: 10 },
  { name: 'Other', value: 5 },
];

const COLORS = ['#0A2B1D', '#1A4731', '#2C6E4F', '#40916C', '#A3E6C2'];

const Analytics = () => {
  return (
    <>
      <header className="page-header">
        <div className="page-title">
          <h1>Analytics Overview</h1>
          <p>Detailed breakdown of store performance.</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary">
            <Calendar size={16} /> Last 30 Days
          </button>
          <button className="btn-primary" style={{borderRadius: 24, padding: '10px 20px'}}>
            <Download size={16} /> Export Report
          </button>
        </div>
      </header>

      <div className="page-content">
        <div className="kpi-grid">
          <div className="kpi-card" style={{position: 'relative'}}>
            <div className="kpi-header">
              <div className="kpi-icon" style={{background: 'var(--primary-light)', color: 'var(--primary-dark)', width: 28, height: 28}}><DollarSign size={14} /></div>
              <div className="kpi-trend trend-up" style={{background: 'var(--success-bg)', padding: '4px 8px', borderRadius: 12}}>
                <TrendingUp size={12} /> +12.5%
              </div>
            </div>
            <div className="kpi-title" style={{marginBottom: 4, textTransform: 'none', fontWeight: 500}}>Total Revenue</div>
            <div className="kpi-value" style={{fontSize: 32}}>$124,500</div>
          </div>
          
          <div className="kpi-card" style={{position: 'relative'}}>
            <div className="kpi-header">
              <div className="kpi-icon" style={{background: '#F3F4F6', color: 'var(--text-primary)', width: 28, height: 28}}><ShoppingBag size={14} /></div>
              <div className="kpi-trend trend-up" style={{background: 'var(--success-bg)', padding: '4px 8px', borderRadius: 12}}>
                <TrendingUp size={12} /> +8.2%
              </div>
            </div>
            <div className="kpi-title" style={{marginBottom: 4, textTransform: 'none', fontWeight: 500}}>Total Orders</div>
            <div className="kpi-value" style={{fontSize: 32}}>3,420</div>
          </div>

          <div className="kpi-card" style={{position: 'relative'}}>
            <div className="kpi-header">
              <div className="kpi-icon" style={{background: '#F3F4F6', color: 'var(--text-primary)', width: 28, height: 28}}><Users size={14} /></div>
              <div className="kpi-trend trend-down" style={{background: 'var(--danger-bg)', padding: '4px 8px', borderRadius: 12}}>
                <TrendingDown size={12} /> -2.1%
              </div>
            </div>
            <div className="kpi-title" style={{marginBottom: 4, textTransform: 'none', fontWeight: 500}}>Active Customers</div>
            <div className="kpi-value" style={{fontSize: 32}}>1,854</div>
          </div>

          <div className="kpi-card" style={{position: 'relative'}}>
            <div className="kpi-header">
              <div className="kpi-icon" style={{background: '#F3F4F6', color: 'var(--text-primary)', width: 28, height: 28}}><Tag size={14} /></div>
              <div className="kpi-trend trend-up" style={{background: 'var(--success-bg)', padding: '4px 8px', borderRadius: 12}}>
                <TrendingUp size={12} /> +5.4%
              </div>
            </div>
            <div className="kpi-title" style={{marginBottom: 4, textTransform: 'none', fontWeight: 500}}>Avg. Order Value</div>
            <div className="kpi-value" style={{fontSize: 32}}>$36.40</div>
          </div>
        </div>

        <div className="card" style={{marginBottom: 24}}>
          <div className="card-header">
            <div>
              <h2 className="card-title">Sales Over Time</h2>
              <p style={{fontSize: 14, color: 'var(--text-secondary)'}}>Daily revenue for the selected period.</p>
            </div>
            <div className="tabs" style={{marginBottom: 0}}>
              <div className="tab">Daily</div>
              <div className="tab">Weekly</div>
              <div className="tab active" style={{borderRadius: 8}}>Monthly</div>
            </div>
          </div>
          <div style={{height: 300, width: '100%'}}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary-dark)" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="var(--primary-dark)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--text-secondary)'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'var(--text-secondary)'}} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip 
                  contentStyle={{borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                  formatter={(value) => [`$${value}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="value" stroke="var(--primary-dark)" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dashboard-columns">
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Category Distribution</h2>
                <p style={{fontSize: 14, color: 'var(--text-secondary)'}}>Revenue breakdown by product category.</p>
              </div>
            </div>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 250}}>
              <div style={{width: 200, height: 200, position: 'relative'}}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center'}}>
                  <div style={{fontSize: 12, color: 'var(--text-secondary)'}}>Top Category</div>
                  <div style={{fontSize: 16, fontWeight: 600}}>Living Room</div>
                </div>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginLeft: 24}}>
                {pieData.map((item, index) => (
                  <div key={item.name} style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <div style={{width: 10, height: 10, borderRadius: '50%', backgroundColor: COLORS[index]}}></div>
                    <span style={{fontSize: 13, color: 'var(--text-secondary)'}}>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Top Regions</h2>
                <p style={{fontSize: 14, color: 'var(--text-secondary)'}}>Sales performance by location.</p>
              </div>
              <a href="#" style={{fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 4}}>
                View Map <ArrowRight size={14} />
              </a>
            </div>
            <div style={{display: 'flex', alignItems: 'flex-end', height: 200, gap: 16, marginTop: 20}}>
              {/* Fake bar chart for regions */}
              {[
                {name: 'North America', value: 85},
                {name: 'Europe', value: 65},
                {name: 'Asia Pacific', value: 45},
                {name: 'Latin America', value: 25},
                {name: 'Middle East', value: 15}
              ].map(region => (
                <div key={region.name} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%'}}>
                  <div style={{
                    width: '100%', 
                    height: `${region.value}%`, 
                    backgroundColor: 'var(--primary-light)', 
                    borderRadius: '4px 4px 0 0',
                    transition: 'all 0.3s'
                  }}></div>
                  <div style={{fontSize: 10, color: 'var(--text-secondary)', marginTop: 8, whiteSpace: 'nowrap', transform: 'rotate(-45deg)', transformOrigin: 'top left', height: 40}}>
                    {region.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Analytics;
