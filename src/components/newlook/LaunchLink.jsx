import { Link } from 'react-router-dom'
import { launchCta } from '../../config/launch'

// The main call to action. Says "Join the waitlist" today, then "Get early access", then "Download the app".
export default function LaunchLink({ className = 'nw-btn nw-l' }) {
  const { label, href } = launchCta()
  return <Link to={href} className={className}>{label}</Link>
}
