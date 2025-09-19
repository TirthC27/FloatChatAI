import React from 'react'
import './landing.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LandingCard } from './components/LandingCard'
import { AuthPage } from './components/AuthPage'
import { Dashboard } from './components/Dashboard'

export default function App() {
	return (
		<Router>
			<Routes>
				<Route path="/" element={
					<div className="page layout">
						<motion.div 
							className="site-logo"
							initial={{ opacity: 0, y: -30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
						>
							FLOATCHAT AI
						</motion.div>
						<section className="left">
							<motion.h1 
								className="headline"
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
							>
								<span className="headline-primary">Transforming</span><br />
								<span className="headline-secondary">the Ocean</span><br />
								<span className="headline-tertiary">Experience</span>
							</motion.h1>
							<motion.p 
								className="subtext"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
							>
								An intelligent chatbot that helps you query, visualize, and analyze salinity, temperature, and depth parameters from ARGO datasets. Get instant insights and generate interactive charts through natural conversation.
							</motion.p>
							<motion.div 
								className="cta-row"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
							>
								<button className="primary" onClick={() => document.getElementById('soma')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>START CHATTING</button>
								<button className="secondary" onClick={() => window.location.href = '/auth'}>LOGIN / REGISTER</button>
							</motion.div>
						</section>
						<LandingCard />
					</div>
				} />
				<Route path="/auth" element={<AuthPage />} />
				<Route path="/dashboard" element={<Dashboard />} />
			</Routes>
		</Router>
	)
}


