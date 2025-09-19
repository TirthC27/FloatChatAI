import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Custom hook for typewriter effect
const useTypewriter = (text, speed = 30) => {
	const [displayText, setDisplayText] = useState('')
	const [currentIndex, setCurrentIndex] = useState(0)
	const [isComplete, setIsComplete] = useState(false)

	useEffect(() => {
		if (currentIndex < text.length) {
			const timeout = setTimeout(() => {
				setDisplayText(prev => prev + text[currentIndex])
				setCurrentIndex(prev => prev + 1)
			}, speed)

			return () => clearTimeout(timeout)
		} else {
			setIsComplete(true)
		}
	}, [currentIndex, text, speed])

	useEffect(() => {
		setDisplayText('')
		setCurrentIndex(0)
		setIsComplete(false)
	}, [text])

	return { displayText, isComplete }
}

// Typewriter Message Component
const TypewriterMessage = ({ message, onComplete }) => {
	const { displayText, isComplete } = useTypewriter(message.text, 25)

	useEffect(() => {
		if (isComplete && onComplete) {
			onComplete()
		}
	}, [isComplete, onComplete])

	return (
		<div className="message-text">
			<p>{displayText}</p>
			{!isComplete && <span className="typewriter-cursor">|</span>}
		</div>
	)
}

export function Dashboard() {
	const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}')
	const [messages, setMessages] = useState([
		{
			id: 1,
			text: "Hello! I'm your Floatchat AI assistant. I can help you explore ocean data, analyze ARGO float measurements, and answer questions about marine science. Click the chart icon in the header to view real-time ocean parameter graphs! What would you like to know?",
			sender: 'bot',
			timestamp: new Date(),
			status: 'delivered',
			isTyping: false
		}
	])
	const [inputMessage, setInputMessage] = useState('')
	const [isTyping, setIsTyping] = useState(false)
	const [sidebarOpen, setSidebarOpen] = useState(true)
	const [rightSidebarOpen, setRightSidebarOpen] = useState(true)
	const [conversations, setConversations] = useState([
		{ id: 1, title: "Ocean Data Analysis", lastMessage: "Hello! I'm your Floatchat AI assistant...", timestamp: new Date(), active: true },
		{ id: 2, title: "ARGO Float Discussion", lastMessage: "Great question! ARGO floats are...", timestamp: new Date(Date.now() - 86400000), active: false },
		{ id: 3, title: "Marine Science Chat", lastMessage: "Ocean temperature data shows...", timestamp: new Date(Date.now() - 172800000), active: false }
	])
	const messagesEndRef = useRef(null)
	const inputRef = useRef(null)

	// Pre-written responses for the bot
	const botResponses = [
		"Great question! ARGO floats are autonomous instruments that drift with ocean currents and collect temperature, salinity, and pressure data from the upper 2000 meters of the ocean.",
		"Ocean temperature data shows fascinating patterns! The surface temperature varies significantly with latitude, season, and ocean currents. Would you like me to show you some specific temperature trends?",
		"Salinity measurements from ARGO floats reveal the ocean's salt content distribution. This data is crucial for understanding ocean circulation and climate patterns.",
		"I can help you analyze ocean data from different regions. The Pacific, Atlantic, and Indian oceans each have unique characteristics. Which region interests you most?",
		"ARGO floats surface every 10 days to transmit data via satellite. There are over 4000 active floats worldwide, providing real-time ocean monitoring!",
		"Ocean currents play a vital role in climate regulation. The Gulf Stream, for example, transports warm water from the tropics to the North Atlantic.",
		"Marine ecosystems are incredibly diverse! From coral reefs to deep-sea vents, each environment has unique data patterns we can explore together.",
		"Climate change affects ocean temperatures and salinity. ARGO data helps scientists track these changes over time and predict future trends.",
		"I can help you create visualizations of ocean data! Charts and maps make it easier to understand complex marine phenomena.",
		"Did you know that the ocean absorbs about 30% of the CO2 we emit? This affects ocean chemistry and marine life in fascinating ways."
	]

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
	}

	useEffect(() => {
		scrollToBottom()
	}, [messages])

	const handleSendMessage = async (e) => {
		e.preventDefault()
		if (!inputMessage.trim()) return

		const userMessage = {
			id: Date.now(),
			text: inputMessage,
			sender: 'user',
			timestamp: new Date(),
			status: 'sent',
			isTyping: false
		}

		setMessages(prev => [...prev, userMessage])
		setInputMessage('')
		setIsTyping(true)

		// Simulate bot typing delay
		setTimeout(() => {
			const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)]
			const botMessage = {
				id: Date.now() + 1,
				text: randomResponse,
				sender: 'bot',
				timestamp: new Date(),
				status: 'delivered',
				isTyping: true
			}
			setMessages(prev => [...prev, botMessage])
			setIsTyping(false)
		}, 1500 + Math.random() * 1000)
	}

	const formatTime = (date) => {
		return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
	}

	const handleTypewriterComplete = (messageId) => {
		setMessages(prev => prev.map(msg => 
			msg.id === messageId 
				? { ...msg, isTyping: false }
				: msg
		))
	}

	return (
		<div className="llm-dashboard">
			{/* Sidebar */}
			<AnimatePresence>
				{sidebarOpen && (
					<motion.div 
						className="llm-sidebar"
						initial={{ x: -300, opacity: 0 }}
						animate={{ x: 0, opacity: 1 }}
						exit={{ x: -300, opacity: 0 }}
						transition={{ duration: 0.3, ease: "easeInOut" }}
					>
						<div className="sidebar-header">
							<div className="sidebar-logo">
								<div className="logo-icon">🌊</div>
								<span className="logo-text">Floatchat AI</span>
							</div>
							<button 
								className="new-chat-btn"
								onClick={() => {
									setMessages([{
										id: Date.now(),
										text: "Hello! I'm your Floatchat AI assistant. I can help you explore ocean data, analyze ARGO float measurements, and answer questions about marine science. Click the chart icon in the header to view real-time ocean parameter graphs! What would you like to know?",
										sender: 'bot',
										timestamp: new Date(),
										status: 'delivered',
										isTyping: true
									}])
								}}
							>
								<svg width="16" height="16" viewBox="0 0 24 24" fill="none">
									<path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
								</svg>
								New Chat
							</button>
						</div>
						
						<div className="conversations-list">
							{conversations.map((conversation) => (
								<motion.div
									key={conversation.id}
									className={`conversation-item ${conversation.active ? 'active' : ''}`}
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
								>
									<div className="conversation-content">
										<h4 className="conversation-title">{conversation.title}</h4>
										<p className="conversation-preview">{conversation.lastMessage}</p>
										<span className="conversation-time">{formatTime(conversation.timestamp)}</span>
									</div>
								</motion.div>
							))}
						</div>
						
						<div className="sidebar-footer">
							<div className="user-info">
								<div className="user-avatar">👤</div>
								<span className="user-name">{currentUser.name || 'User'}</span>
							</div>
							<button 
								className="logout-btn"
								onClick={() => {
									localStorage.removeItem('currentUser')
									window.location.href = '/'
								}}
							>
								<svg width="16" height="16" viewBox="0 0 24 24" fill="none">
									<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								</svg>
								Logout
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Main Content */}
			<div className="llm-main-content">
				{/* Header */}
				<div className="llm-header">
					<div className="header-left">
						<button 
							className="sidebar-toggle"
							onClick={() => setSidebarOpen(!sidebarOpen)}
						>
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
								<path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
							</svg>
						</button>
						<div className="current-conversation">
							<h2>Ocean Data Analysis</h2>
						</div>
					</div>
					<div className="header-actions">
						<button 
							className={`action-btn ${rightSidebarOpen ? 'active' : ''}`}
							onClick={() => setRightSidebarOpen(!rightSidebarOpen)}
							title="Toggle Ocean Data Graphs"
						>
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
								<path d="M3 3v18h18M9 9h6M9 15h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</button>
						<button className="action-btn">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
								<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</button>
						<button className="action-btn">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none">
								<path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
							</svg>
						</button>
					</div>
				</div>

			{/* Chat Container */}
			<div className="llm-chat-container">
				<div className="llm-messages">
					{messages.map((message) => (
						<motion.div
							key={message.id}
							className={`llm-message ${message.sender}`}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, ease: "easeOut" }}
						>
							<div className="message-avatar">
								{message.sender === 'bot' ? '🌊' : '👤'}
							</div>
							<div className="message-content">
								{message.sender === 'bot' && message.isTyping ? (
									<TypewriterMessage 
										message={message} 
										onComplete={() => handleTypewriterComplete(message.id)}
									/>
								) : (
									<div className="message-text">
										<p>{message.text}</p>
									</div>
								)}
								<div className="message-meta">
									<span className="message-time">{formatTime(message.timestamp)}</span>
									{message.sender === 'user' && (
										<span className="message-status">
											{message.status === 'sent' ? '✓' : '✓✓'}
										</span>
									)}
								</div>
							</div>
						</motion.div>
					))}
					
					{/* Typing Indicator */}
					<AnimatePresence>
						{isTyping && (
							<motion.div
								className="llm-message bot typing"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -20 }}
								transition={{ duration: 0.3 }}
							>
								<div className="message-avatar">🌊</div>
								<div className="message-content">
									<div className="typing-indicator">
										<span></span>
										<span></span>
										<span></span>
									</div>
								</div>
							</motion.div>
						)}
					</AnimatePresence>
					
					<div ref={messagesEndRef} />
				</div>
			</div>

			{/* Input Area */}
			<div className="llm-input-area">
				<form onSubmit={handleSendMessage} className="llm-input-form">
					<div className="llm-input-container">
						<input
							ref={inputRef}
							type="text"
							value={inputMessage}
							onChange={(e) => setInputMessage(e.target.value)}
							placeholder="Ask me anything about ocean data..."
							className="llm-input"
							disabled={isTyping}
						/>
						<button 
							type="submit" 
							className="llm-send-btn"
							disabled={!inputMessage.trim() || isTyping}
						>
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
								<path
									d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"
									fill="currentColor"
								/>
							</svg>
						</button>
					</div>
				</form>
			</div>
			</div>

			{/* Right Sidebar - Ocean Data Graphs */}
			<AnimatePresence>
				{rightSidebarOpen && (
					<motion.div 
						className="llm-right-sidebar"
						initial={{ x: 300, opacity: 0 }}
						animate={{ x: 0, opacity: 1 }}
						exit={{ x: 300, opacity: 0 }}
						transition={{ duration: 0.3, ease: "easeInOut" }}
					>
						<div className="right-sidebar-header">
							<h3>Ocean Parameters</h3>
							<button 
								className="close-right-sidebar"
								onClick={() => setRightSidebarOpen(false)}
							>
								<svg width="16" height="16" viewBox="0 0 24 24" fill="none">
									<path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
								</svg>
							</button>
						</div>
						
						<div className="graphs-container">
							{/* Salinity Graph */}
							<div className="graph-card">
								<div className="graph-header">
									<h4>Salinity Profile</h4>
									<span className="graph-unit">PSU</span>
								</div>
								<div className="graph-content">
									<div className="graph-chart">
										<svg viewBox="0 0 300 200" className="salinity-chart">
											{/* Grid lines */}
											<defs>
												<pattern id="grid" width="30" height="20" patternUnits="userSpaceOnUse">
													<path d="M 30 0 L 0 0 0 20" fill="none" stroke="rgba(43, 119, 255, 0.1)" strokeWidth="1"/>
												</pattern>
											</defs>
											<rect width="100%" height="100%" fill="url(#grid)" />
											
											{/* Salinity curve */}
											<path 
												d="M 20 50 Q 80 30 120 40 T 200 35 T 280 45" 
												fill="none" 
												stroke="url(#salinityGradient)" 
												strokeWidth="3"
												strokeLinecap="round"
											/>
											
											{/* Data points */}
											<circle cx="20" cy="50" r="4" fill="var(--primary)" />
											<circle cx="80" cy="30" r="4" fill="var(--primary)" />
											<circle cx="120" cy="40" r="4" fill="var(--primary)" />
											<circle cx="160" cy="35" r="4" fill="var(--primary)" />
											<circle cx="200" cy="35" r="4" fill="var(--primary)" />
											<circle cx="240" cy="40" r="4" fill="var(--primary)" />
											<circle cx="280" cy="45" r="4" fill="var(--primary)" />
											
											{/* Gradient definition */}
											<defs>
												<linearGradient id="salinityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
													<stop offset="0%" stopColor="var(--primary)" />
													<stop offset="100%" stopColor="var(--primary-600)" />
												</linearGradient>
											</defs>
											
											{/* Axis labels */}
											<text x="10" y="60" fontSize="10" fill="var(--muted)">Depth</text>
											<text x="150" y="190" fontSize="10" fill="var(--muted)">Salinity (PSU)</text>
										</svg>
									</div>
									<div className="graph-stats">
										<div className="stat-item">
											<span className="stat-label">Current</span>
											<span className="stat-value">34.8 PSU</span>
										</div>
										<div className="stat-item">
											<span className="stat-label">Range</span>
											<span className="stat-value">33.2 - 35.1</span>
										</div>
									</div>
								</div>
							</div>

							{/* Temperature Graph */}
							<div className="graph-card">
								<div className="graph-header">
									<h4>Temperature Profile</h4>
									<span className="graph-unit">°C</span>
								</div>
								<div className="graph-content">
									<div className="graph-chart">
										<svg viewBox="0 0 300 200" className="temperature-chart">
											{/* Grid lines */}
											<rect width="100%" height="100%" fill="url(#grid)" />
											
											{/* Temperature curve */}
											<path 
												d="M 20 80 Q 80 60 120 70 T 200 65 T 280 75" 
												fill="none" 
												stroke="url(#temperatureGradient)" 
												strokeWidth="3"
												strokeLinecap="round"
											/>
											
											{/* Data points */}
											<circle cx="20" cy="80" r="4" fill="#ff6b6b" />
											<circle cx="80" cy="60" r="4" fill="#ff6b6b" />
											<circle cx="120" cy="70" r="4" fill="#ff6b6b" />
											<circle cx="160" cy="65" r="4" fill="#ff6b6b" />
											<circle cx="200" cy="65" r="4" fill="#ff6b6b" />
											<circle cx="240" cy="70" r="4" fill="#ff6b6b" />
											<circle cx="280" cy="75" r="4" fill="#ff6b6b" />
											
											{/* Gradient definition */}
											<defs>
												<linearGradient id="temperatureGradient" x1="0%" y1="0%" x2="100%" y2="0%">
													<stop offset="0%" stopColor="#ff6b6b" />
													<stop offset="100%" stopColor="#ff8e8e" />
												</linearGradient>
											</defs>
											
											{/* Axis labels */}
											<text x="10" y="90" fontSize="10" fill="var(--muted)">Depth</text>
											<text x="150" y="190" fontSize="10" fill="var(--muted)">Temperature (°C)</text>
										</svg>
									</div>
									<div className="graph-stats">
										<div className="stat-item">
											<span className="stat-label">Current</span>
											<span className="stat-value">18.5°C</span>
										</div>
										<div className="stat-item">
											<span className="stat-label">Range</span>
											<span className="stat-value">15.2 - 22.1</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}
