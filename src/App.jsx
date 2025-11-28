import React from 'react';
import Profile from './components/Profile';
import LinkCard from './components/LinkCard';
import ShareButton from './components/ShareButton';
import FloatingCTA from './components/FloatingCTA';
import './App.css';

function App() {
  // Data for PixelKai
  const profileData = {
    name: "PixelKai",
    bio: "Turning gameplay into entertainment for 100k+ humans.",
    image: "/images/profile.png"
  };

  const mainCTA = {
    title: "🔴 WATCH LIVE ON TWITCH",
    url: "https://twitch.tv",
    variant: "main-cta"
  };

  const links = [
    {
      title: "YouTube Highlights",
      url: "https://youtube.com",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>,
    },
    {
      title: "Join the Discord",
      url: "https://discord.com",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.419 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.419 0 1.334-.946 2.419-2.157 2.419z" /></svg>,
    },
    {
      title: "My PC Setup / Gear",
      url: "https://amazon.com",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>,
    },
    {
      title: "Merch Store",
      url: "https://shopify.com",
      icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>,
    }
  ];

  return (
    <div className="app-container">
      <ShareButton />
      <FloatingCTA />

      <div className="background-elements">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
      </div>

      <Profile
        name={profileData.name}
        bio={profileData.bio}
        image={profileData.image}
      />

      <div className="links-container">
        {/* Main CTA */}
        <LinkCard
          title={mainCTA.title}
          url={mainCTA.url}
          variant={mainCTA.variant}
        />

        {/* Social Proof */}
        <div className="social-proof">
          <span className="proof-icon">🏆</span>
          Joined by 50,000+ gamers • Top 1% on Twitch
        </div>

        {/* Standard Links */}
        {links.map((link, index) => (
          <LinkCard
            key={index}
            title={link.title}
            url={link.url}
            icon={link.icon}
            variant="standard"
          />
        ))}
      </div>

      {/* Secondary CTA */}
      <a href="mailto:contact.avolve@gmail.com" className="secondary-cta">
        💼 Brand Deals & Sponsorships (Email)
      </a>

      {/* Brand Personality */}
      <div className="brand-personality">
        GG WP. Always.
      </div>

      <footer className="footer">
        <p>© 2024 PixelKai Media.</p>
      </footer>
    </div>
  );
}

export default App;
