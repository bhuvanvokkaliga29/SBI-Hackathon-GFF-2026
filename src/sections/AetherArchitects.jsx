import React from 'react';
import { motion } from 'framer-motion';

export default function AetherArchitects() {
  return (
    <section className="aether-section">
      <div className="aether-container">
        <div className="aether-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="aether-title"
          >
            Aether / Architects
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="aether-subtitle"
          >
            Dashboard-like visual hierarchy and dense but readable content organization. Optimized for product showcases and interface-first landing experiences.
          </motion.p>
        </div>

        <div className="aether-grid">
          {/* Main Dashboard Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="aether-card col-span-2 row-span-2"
          >
            <div className="aether-card-header">
              <span className="aether-label">System Overview</span>
              <button className="aether-button">Manage Nodes</button>
            </div>
            <div className="aether-card-body">
              <img src="/financial_dashboard_1_1782205917557.png" alt="Financial Dashboard" className="aether-image-full" />
            </div>
          </motion.div>

          {/* Portfolio Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="aether-card"
          >
            <div className="aether-card-header">
              <span className="aether-label">Portfolio Analytics</span>
            </div>
            <div className="aether-card-body">
               <img src="/financial_portfolio_1_1782205949464.png" alt="Financial Portfolio" className="aether-image-full" />
            </div>
          </motion.div>

          {/* Market Chart Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="aether-card"
          >
            <div className="aether-card-header">
              <span className="aether-label">Market Dynamics</span>
            </div>
            <div className="aether-card-body">
               <img src="/financial_chart_1_1782205937952.png" alt="Financial Chart" className="aether-image-full" />
            </div>
          </motion.div>
          
           {/* Summary Stats */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="aether-card col-span-2 flex-row-card"
          >
            <div className="aether-stat">
               <span className="aether-stat-label">Total Volume</span>
               <span className="aether-stat-value">$1,204,500</span>
            </div>
            <div className="aether-stat">
               <span className="aether-stat-label">Active Nodes</span>
               <span className="aether-stat-value">342</span>
            </div>
            <div className="aether-stat">
               <span className="aether-stat-label">System Status</span>
               <span className="aether-stat-value text-accent">Optimal</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

