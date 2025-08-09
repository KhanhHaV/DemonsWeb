const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const expressLayouts = require('express-ejs-layouts');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Use express-ejs-layouts
app.use(expressLayouts);
app.set('layout', 'layout');

// Language middleware
app.use((req, res, next) => {
    // Detect language from URL path
    const isEnglishPath = req.path.startsWith('/en');
    req.language = isEnglishPath ? 'en' : 'vi';
    res.locals.currentLang = req.language;
    res.locals.req = req; 
    next();
});

// Routes - Vietnamese
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Trang chủ',
        currentPage: 'home',
        language: 'vi'
    });
});

app.get('/gioi-thieu', (req, res) => {
    res.render('about', {
        title: 'Giới thiệu Chung',
        currentPage: 'about',
        language: 'vi'
    });
});

app.get('/san-pham', (req, res) => {
    res.render('products', {
        title: 'Sản phẩm',
        currentPage: 'products',
        language: 'vi'
    });
});

app.get('/tin-tuc', (req, res) => {
    res.render('news', {
        title: 'Tin tức',
        currentPage: 'news',
        language: 'vi'
    });
});

app.get('/tuyen-dung', (req, res) => {
    res.render('careers', {
        title: 'Tuyển dụng',
        currentPage: 'careers',
        language: 'vi'
    });
});

app.get('/thi-truong', (req, res) => {
    res.render('market', {
        title: 'Thị Trường',
        currentPage: 'market',
        language: 'vi'
    });
});

app.get('/lien-he', (req, res) => {
    res.render('contact', {
        title: 'Liên hệ',
        currentPage: 'contact',
        language: 'vi'
    });
});

// Test route for mobile expand functionality
app.get('/test-mobile', (req, res) => {
    res.sendFile(path.join(__dirname, 'test-mobile.html'));
});

// Routes - English
app.get('/en', (req, res) => {
    res.render('index-en', {
        title: 'Home',
        currentPage: 'home',
        language: 'en'
    });
});

app.get('/en/about', (req, res) => {
    res.render('about-en', {
        title: 'About Us',
        currentPage: 'about',
        language: 'en'
    });
});

app.get('/en/products', (req, res) => {
    res.render('products-en', {
        title: 'Products',
        currentPage: 'products',
        language: 'en'
    });
});

app.get('/en/news', (req, res) => {
    res.render('news-en', {
        title: 'News',
        currentPage: 'news',
        language: 'en'
    });
});

app.get('/en/careers', (req, res) => {
    res.render('careers-en', {
        title: 'Careers',
        currentPage: 'careers',
        language: 'en'
    });
});

app.get('/en/market', (req, res) => {
    res.render('market-en', {
        title: 'Market',
        currentPage: 'market',
        language: 'en'
    });
});

app.get('/en/contact', (req, res) => {
    res.render('contact-en', {
        title: 'Contact',
        currentPage: 'contact',
        language: 'en'
    });
});

// Language switch route
app.get('/switch-language', (req, res) => {
    const currentLang = req.query.lang || 'en';
    const currentPath = req.query.path || '/';
    
    console.log('Current lang:', currentLang);
    console.log('Current path:', currentPath);
    
    if (currentLang === 'en') {
        // User wants to switch TO English (currently on Vietnamese)
        let enPath = currentPath;
        if (!currentPath.startsWith('/en')) {
            // Map Vietnamese routes to English routes
            const routeMapping = {
                '/': '/en',
                '/gioi-thieu': '/en/about',
                '/san-pham': '/en/products',
                '/tin-tuc': '/en/news',
                '/tuyen-dung': '/en/careers',
                '/thi-truong': '/en/market',
                '/lien-he': '/en/contact'
            };
            
            enPath = routeMapping[currentPath] || '/en';
        }
        console.log('Redirecting to English:', enPath);
        res.redirect(enPath);
    } else {
        // User wants to switch TO Vietnamese (currently on English)
        let viPath = currentPath;
        if (currentPath.startsWith('/en')) {
            // Map English routes to Vietnamese routes
            const routeMapping = {
                '/en': '/',
                '/en/about': '/gioi-thieu',
                '/en/products': '/san-pham',
                '/en/news': '/tin-tuc',
                '/en/careers': '/tuyen-dung',
                '/en/market': '/thi-truong',
                '/en/contact': '/lien-he'
            };
            
            viPath = routeMapping[currentPath] || '/';
        }
        console.log('Redirecting to Vietnamese:', viPath);
        res.redirect(viPath);
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}); 