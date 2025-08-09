# HAVIET Foods Website Template

Một template website Node.js được thiết kế dựa trên website của HAVIET Foods, với giao diện hiện đại và responsive.

## Tính năng

- **Giao diện responsive**: Tương thích với mọi thiết bị
- **Navigation đa cấp**: Menu dropdown với submenu
- **Trang chủ**: Hero section, giới thiệu, sản phẩm nổi bật, tin tức
- **Trang giới thiệu**: Thông tin chi tiết về công ty
- **Trang sản phẩm**: Hiển thị các danh mục sản phẩm
- **Trang tin tức**: Tin tức và bài viết
- **Trang tuyển dụng**: Thông tin tuyển dụng và form ứng tuyển
- **Trang thị trường**: Hệ thống phân phối và hợp tác
- **Trang liên hệ**: Form liên hệ và thông tin công ty

## Công nghệ sử dụng

- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **EJS**: Template engine
- **CSS3**: Styling với Flexbox và Grid
- **JavaScript**: Interactive functionality
- **Font Awesome**: Icons

## Cài đặt

1. Clone repository:
```bash
git clone <repository-url>
cd haviet-foods-template
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy ứng dụng:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

4. Truy cập website:
```
http://localhost:3000
```

## Cấu trúc thư mục

```
haviet-foods-template/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── README.md             # Project documentation
├── public/               # Static files
│   ├── css/
│   │   └── style.css    # Main stylesheet
│   ├── js/
│   │   └── main.js      # Main JavaScript file
│   └── images/          # Image assets
├── views/                # EJS templates
│   ├── layout.ejs       # Main layout template
│   ├── index.ejs        # Home page
│   ├── about.ejs        # About page
│   ├── products.ejs     # Products page
│   ├── news.ejs         # News page
│   ├── careers.ejs      # Careers page
│   ├── market.ejs       # Market page
│   ├── contact.ejs      # Contact page
│   └── partials/        # Partial templates
│       ├── header.ejs
│       └── footer.ejs
```

## Routes

- `/` - Trang chủ
- `/gioi-thieu` - Giới thiệu
- `/san-pham` - Sản phẩm
- `/tin-tuc` - Tin tức
- `/tuyen-dung` - Tuyển dụng
- `/thi-truong` - Thị trường
- `/lien-he` - Liên hệ

## Tùy chỉnh

### Thay đổi thông tin công ty
Chỉnh sửa thông tin trong các file template:
- `views/layout.ejs` - Header và footer
- `views/contact.ejs` - Thông tin liên hệ

### Thêm sản phẩm mới
1. Thêm hình ảnh vào `public/images/`
2. Cập nhật `views/products.ejs` với thông tin sản phẩm mới

### Thay đổi màu sắc
Chỉnh sửa CSS variables trong `public/css/style.css`:
```css
:root {
    --primary-color: #e74c3c;
    --secondary-color: #2c3e50;
    --text-color: #333;
    --light-bg: #f8f9fa;
}
```

## Responsive Design

Website được thiết kế responsive với các breakpoints:
- Desktop: > 1200px
- Tablet: 768px - 1200px
- Mobile: < 768px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- IE11+

## Deployment

### Heroku
1. Tạo file `Procfile`:
```
web: node app.js
```

2. Deploy:
```bash
heroku create
git push heroku main
```

### VPS/Dedicated Server
1. Cài đặt Node.js và PM2
2. Clone repository
3. Chạy `npm install`
4. Start với PM2: `pm2 start app.js`

## Contributing

1. Fork repository
2. Tạo feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push branch: `git push origin feature/new-feature`
5. Tạo Pull Request

## License

MIT License - xem file LICENSE để biết thêm chi tiết.

## Liên hệ

- Email: info@havietfoods.vn
- Hotline: 0981.828.686
- Website: https://havietfoods.vn

## Changelog

### Version 1.0.0
- Initial release
- Responsive design
- Complete page templates
- Interactive features
- SEO optimized 