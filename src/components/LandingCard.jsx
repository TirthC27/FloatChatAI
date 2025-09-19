import React from 'react'
import { motion } from 'framer-motion'
import oceanVideo from '../assets/Video_Orientation_Changed_To_Vertical.mp4'

export function LandingCard() {
	return (
		<motion.div 
			className="card" 
			id="soma"
			initial={{ opacity: 0, x: 100 }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ duration: 0.8, ease: "easeOut" }}
		>
			<div className="hero">
				<video 
					autoPlay 
					muted 
					loop 
					playsInline
					className="hero-video"
					controls={false}
					preload="auto"
					onLoadedData={(e) => {
						console.log('Video loaded successfully');
						e.target.play().catch(err => console.log('Autoplay failed:', err));
					}}
					onError={(e) => {
						console.log('Video failed to load, showing fallback image');
						e.target.style.display = 'none';
						const fallback = e.target.parentNode.querySelector('.fallback-image');
						if (fallback) fallback.style.display = 'block';
					}}
				>
					<source src={oceanVideo} type="video/mp4" />
					Your browser does not support the video tag.
				</video>
				<img 
					src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
					alt="Ocean waves" 
					className="hero-video fallback-image" 
					style={{ display: 'none' }}
				/>
                <motion.nav 
					className="top-nav"
					initial={{ opacity: 0, y: -30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
				>
                    <button>Chat</button>
                    <button>Query</button>
                    <button>Visualize</button>
                    <button>Insights</button>
                    <button className="cta blue"><span className="dot" /> TRY CHATBOT</button>
                </motion.nav>
				<motion.div 
					className="stats"
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
				>
					<motion.div 
						className="stat"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
					>
						<div className="stat-content">
							<p className="muted">Natural language queries</p>
							<div className="big">24/7</div>
							<p className="sub">AI assistance</p>
						</div>
						<button className="pill">↗</button>
					</motion.div>
					<motion.div 
						className="stat"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
					>
						<div className="stat-content">
							<p className="muted">Instant insights from</p>
							<div className="big">ARGO</div>
							<p className="sub">ocean data</p>
						</div>
						<button className="pill">↗</button>
					</motion.div>
				</motion.div>
			</div>
		</motion.div>
	)
}


