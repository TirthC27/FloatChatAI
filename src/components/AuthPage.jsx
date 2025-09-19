import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import '../auth.css'

export function AuthPage() {
	const [isLogin, setIsLogin] = useState(true)
	const [formData, setFormData] = useState({
		email: '',
		password: '',
		confirmPassword: ''
	})
	const [showPassword, setShowPassword] = useState(false)
	const [errors, setErrors] = useState({ email: '', password: '', confirmPassword: '' })

	// rotating typewriter paragraphs (left side)
	const paragraphs = [
		"Oceanography turns raw ARGO float data into stories of the sea—temperature, salinity, and depth shaping currents and climate.",
		"Floatchat AI lets you ask natural questions about oceans and get charts, maps, and insights without writing code.",
		"From polar waters to the equator, ARGO sensors surface and dive, sending home millions of measurements each month.",
		"Use our chat to compare regions, track trends, and discover anomalies—then export visuals for your research."
	]
    const [paraIndex, setParaIndex] = useState(0)
    const [typed, setTyped] = useState("")
    const [phase, setPhase] = useState("typing") // typing | pausing
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        let t
		const current = paragraphs[paraIndex]
        if (phase === 'typing') {
			if (typed.length < current.length) {
				t = window.setTimeout(() => setTyped(current.slice(0, typed.length + 1)), 18)
			} else {
                t = window.setTimeout(() => setPhase('pausing'), 2000)
			}
        } else if (phase === 'pausing') {
            // fade out current card
            t = window.setTimeout(() => {
                setIsVisible(false)
                // after fade out, change content and fade in
                setTimeout(() => {
                    setParaIndex((paraIndex + 1) % paragraphs.length)
                    setTyped('')
                    setPhase('typing')
                    setIsVisible(true)
                }, 500)
            }, 1000)
		}
		return () => t && clearTimeout(t)
	}, [typed, phase, paraIndex])
	const navigate = useNavigate()

	const handleInputChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		})
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		// simple visible validation
		const nextErrors = { email: '', password: '', confirmPassword: '' }
		const emailOk = /[^@\s]+@[^@\s]+\.[^@\s]+/.test(formData.email)
		if (!emailOk) nextErrors.email = 'Enter a valid email address'
		if (formData.password.length < 6) nextErrors.password = 'Minimum 6 characters'
		if (!isLogin && formData.password !== formData.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match'
		setErrors(nextErrors)
		if (nextErrors.email || nextErrors.password || nextErrors.confirmPassword) return

		if (isLogin) {
			// Login logic
			const users = JSON.parse(localStorage.getItem('users') || '[]')
			const user = users.find(u => u.email === formData.email && u.password === formData.password)
			
			if (user) {
				localStorage.setItem('currentUser', JSON.stringify(user))
				alert('Login successful!')
				navigate('/dashboard')
			} else {
				alert('Invalid email or password!')
			}
		} else {
			// Register logic
			if (formData.password !== formData.confirmPassword) {
				alert('Passwords do not match!')
				return
			}
			
			const users = JSON.parse(localStorage.getItem('users') || '[]')
			const existingUser = users.find(u => u.email === formData.email)
			
			if (existingUser) {
				alert('User already exists!')
				return
			}
			
			const newUser = {
				id: Date.now(),
				email: formData.email,
				password: formData.password,
				name: formData.email.split('@')[0]
			}
			
			users.push(newUser)
			localStorage.setItem('users', JSON.stringify(users))
			localStorage.setItem('currentUser', JSON.stringify(newUser))
			
			alert('Registration successful!')
			navigate('/dashboard')
		}
	}

	const handleDemoLogin = () => {
		// ensure demo account exists in localStorage users array
		const users = JSON.parse(localStorage.getItem('users') || '[]')
		let demo = users.find(u => u.email === 'demo@floatchat.ai')
		if (!demo) {
			demo = { id: 'demo', email: 'demo@floatchat.ai', password: 'demo123', name: 'Demo User' }
			users.push(demo)
			localStorage.setItem('users', JSON.stringify(users))
		}
		localStorage.setItem('currentUser', JSON.stringify(demo))
		alert('Demo login successful!')
		navigate('/dashboard')
	}

	return (
		<div className="auth2">
			<div className="auth2-wrapper">
				<motion.div className="auth2-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="auth2-hero">
					<div className="auth2-brand">FLOATCHAT AI</div>
					<h2 className="auth2-title">Welcome {isLogin ? 'back' : 'aboard'}</h2>
                    <p className="auth2-tag">Sign {isLogin ? 'in to continue' : 'up to get started'} with ocean data.</p>
                    <div className="typewriter-container">
                        <AnimatePresence mode="wait">
                            {isVisible && (
                                <motion.div 
                                    key={paraIndex}
                                    className="typewriter-card active"
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                >
                                    <div className="typewriter-content">
                                        <div className="typewriter-text">
                                            {typed}<span className="typewriter-caret">|</span>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
				</div>
				<div className="auth2-form">
					<div className="auth2-form-card">
						<div className="switcher">
							<button className={`switch ${isLogin ? 'active' : ''}`} onClick={() => setIsLogin(true)}>Login</button>
							<button className={`switch ${!isLogin ? 'active' : ''}`} onClick={() => setIsLogin(false)}>Register</button>
						</div>

						<p className="form-sub">{isLogin ? 'Use your email to access the dashboard.' : 'Create your account to save chats and preferences.'} No spam, no credit card.</p>

						<motion.form onSubmit={handleSubmit} key={isLogin ? 'login' : 'register'} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }} className="auth2-fields">
						<label className="field">
							<span>Email</span>
							<input aria-invalid={!!errors.email} type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleInputChange} required />
							{errors.email && <em className="field-error">{errors.email}</em>}
						</label>
						<label className="field">
							<span>Password</span>
							<div className="password">
								<input aria-invalid={!!errors.password} type={showPassword ? 'text' : 'password'} name="password" placeholder="••••••" value={formData.password} onChange={handleInputChange} required />
								<button type="button" className="peek" onClick={() => setShowPassword(v => !v)}>{showPassword ? 'Hide' : 'Show'}</button>
							</div>
							{errors.password && <em className="field-error">{errors.password}</em>}
						</label>
						{!isLogin && (
							<label className="field">
								<span>Confirm password</span>
								<input aria-invalid={!!errors.confirmPassword} type="password" name="confirmPassword" placeholder="Repeat password" value={formData.confirmPassword} onChange={handleInputChange} required />
								{errors.confirmPassword && <em className="field-error">{errors.confirmPassword}</em>}
							</label>
						)}
						<button className="auth2-submit" type="submit">{isLogin ? 'Sign in' : 'Create account'}</button>
						<div className="auth2-row">
							<button type="button" className="ghost" onClick={handleDemoLogin}>Try demo</button>
							<a className="link" href="#" onClick={(e) => { e.preventDefault(); setIsLogin(!isLogin) }}>{isLogin ? 'Need an account? Register' : 'Have an account? Login'}</a>
						</div>
						<ul className="points">
							<li>Secure login and private storage</li>
							<li>Explore ARGO data with chat</li>
							<li>Switch to demo any time</li>
						</ul>
						</motion.form>
					</div>
				</div>
				</motion.div>
			</div>
		</div>
	)
}
