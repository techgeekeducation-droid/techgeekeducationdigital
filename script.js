const servicesData = [
    {
        category: "Schools & Colleges",
        categoryClass: "education",
        name: "Digital Campus Package",
        features: "Website, Digital Notice Boards, Fee Integration",
        frequency: "Monthly",
        rate: "Custom"
    },
    {
        category: "Schools & Colleges",
        categoryClass: "education",
        name: "Admission Lead Generation",
        features: "Targeted Ads for Admissions, Walk-Ins",
        frequency: "Monthly",
        rate: "Custom"
    },
    {
        category: "Google & Search",
        categoryClass: "google",
        name: "Local SEO & Maps Domination",
        features: "Top Maps Ranking, Review Growth, GBP Setup",
        frequency: "Monthly",
        rate: "5,000"
    },
    {
        category: "Web Design",
        categoryClass: "web",
        name: "Business Launchpad",
        features: "Logo + Basic Website + WhatsApp Setup",
        frequency: "One-time",
        rate: "10,000"
    },
    {
        category: "Google & Search",
        categoryClass: "google",
        name: "Google Business Profile",
        features: "Setup, Verification, 5 Pro Photos",
        frequency: "One-time",
        rate: "2,999"
    },
    {
        category: "Google & Search",
        categoryClass: "google",
        name: "Map SEO Strategy",
        features: "Weekly Updates + Review Growth",
        frequency: "Monthly",
        rate: "1,500"
    },
    {
        category: "Web Design",
        categoryClass: "web",
        name: "Starter \"Smart\" Website",
        features: "Single page, Mobile Fast, WhatsApp",
        frequency: "One-time",
        rate: "7,999"
    },
    {
        category: "Web Design",
        categoryClass: "web",
        name: "Professional Site",
        features: "School/Business Site + Forms + Email",
        frequency: "One-time",
        rate: "18,000"
    },
    {
        category: "Social Media",
        categoryClass: "social",
        name: "Standard Social (FB/IG)",
        features: "8-10 Posts/mo + Engagement",
        frequency: "Monthly",
        rate: "6,000"
    },
    {
        category: "Social Media",
        categoryClass: "social",
        name: "Premium Social Media",
        features: "15 Posts + 4 Reels + Video Editing",
        frequency: "Monthly",
        rate: "10,000"
    },
    {
        category: "Paid Ads",
        categoryClass: "ads",
        name: "Meta Ads Management",
        features: "Campaign Strategy + Targeting",
        frequency: "Monthly",
        rate: "5,000"
    },
    {
        category: "Paid Ads",
        categoryClass: "ads",
        name: "Google Ads Management",
        features: "Local Search Ads + Lead Gen",
        frequency: "Monthly",
        rate: "5,000"
    },
    {
        category: "Maintenance",
        categoryClass: "other",
        name: "Monthly Maintenance",
        features: "Hosting + Security + Map Updates",
        frequency: "Monthly",
        rate: "1,500"
    },
    {
        category: "Special Add-ons",
        categoryClass: "other",
        name: "Review QR Standee",
        features: "Custom QR for Google Reviews",
        frequency: "One-time",
        rate: "999"
    }
];

const grid = document.getElementById('servicesGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderCards(filter = 'all') {
    grid.innerHTML = '';
    
    const filteredData = filter === 'all' 
        ? servicesData 
        : servicesData.filter(s => s.categoryClass === filter);

    filteredData.forEach((service, index) => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="card-category">${service.category}</div>
            <h3 class="card-title">${service.name}</h3>
            <p class="card-features">${service.features}</p>
            <div class="card-footer">
                <div class="card-price">₹${service.rate}<span> / ${service.frequency === 'Monthly' ? 'mo' : 'flat'}</span></div>
                <div class="card-freq">${service.frequency}</div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Initial Render
renderCards();

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCards(btn.dataset.filter);
    });
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Navbar background blur on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(11, 15, 25, 0.9)';
        nav.style.padding = '1rem 0';
        nav.style.backdropFilter = 'blur(10px)';
        nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
        nav.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
    } else {
        nav.style.background = 'transparent';
        nav.style.padding = '1.5rem 0';
        nav.style.backdropFilter = 'none';
        nav.style.boxShadow = 'none';
        nav.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
    }
});
