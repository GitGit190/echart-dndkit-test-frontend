# Kế hoạch triển khai giao diện Dashboard

Triển khai sáu frame trên project Vite hiện tại bằng React, TypeScript, Tailwind CSS, dnd-kit và ECharts. Tất cả dữ liệu và thao tác chạy ở frontend. Products dùng dữ liệu mock, cho phép chèn sản phẩm vào giữa danh sách bằng kéo thả và hiển thị vùng `Drop files to upload` dưới dạng UI tĩnh.

## 1. Màn hình, route và điểm tái sử dụng

| Frame | Route đề xuất | Phần cần triển khai |
| --- | --- | --- |
| [Overview](https://www.figma.com/design/a1iDABntTwsXRi4wbAjRaH/Untitled?node-id=157-31) | `/overview` | Sales và bộ chọn Year/Month/Day, ba thẻ số liệu mini chart, bản đồ và thanh theo quốc gia, Latest Customers, Sessions by device, Transactions và footer. |
| [Products](https://www.figma.com/design/a1iDABntTwsXRi4wbAjRaH/Untitled?node-id=157-34) | `/products` | Toolbar tìm kiếm, nhóm icon và Add product. Danh sách có checkbox, Name, Technology, ID, Price, Edit item và tay nắm kéo. Phân trang 20 sản phẩm với nút trước/sau và nhãn Show 1-20. |
| [Edit Product](https://www.figma.com/design/a1iDABntTwsXRi4wbAjRaH/Untitled?node-id=157-33) | Modal trên `/products` | Product Name, Category, Brand, Price, Details dùng chung, ba ảnh mock, vùng drop file, Save và Delete product. Add product dùng lại bố cục form với tiêu đề và dữ liệu khởi tạo tương ứng. |
| [User Profile](https://www.figma.com/design/a1iDABntTwsXRi4wbAjRaH/Untitled?node-id=157-40) | `/profile` | Cột thông tin cá nhân và kỹ năng, feed bài viết có comment và like, cột Experience và Education. Dùng ảnh mock có sẵn cho avatar. |
| [Settings](https://www.figma.com/design/a1iDABntTwsXRi4wbAjRaH/Untitled?node-id=157-36) | `/settings` | Ảnh đại diện, Language & Time, Social accounts, Another accounts, General information, Password information, Alerts & Notifications, Email Settings và Recent Devices. |
| [Billing](https://www.figma.com/design/a1iDABntTwsXRi4wbAjRaH/Untitled?node-id=157-19) | `/billing` | Thẻ gói đăng ký và Order History, General information, Card details và footer. |

- Giữ `BrowserRouter`, `MainLayout` và `Outlet` trong `App.tsx`. Thêm các route cùng cấp với `/overview`, cho `/` chuyển đến `/overview` và giữ fallback `NotFound`.
- Hoàn thiện `Header`, `Search`, `Menu` và `SideBar` theo frame. Pages chứa Profile và Settings. Sales chứa Product List và Billing. Dùng config navigation và route active để mở nhóm tương ứng, áp dụng màu active cho cả chữ và icon. Các mục thiếu frame chỉ cần thể hiện trong menu theo thiết kế.
- Dùng cấu trúc đang có `src/component`, `src/pages`, `src/layout`, `src/type`, `src/assets`. Mỗi màn hình mới nằm ở `src/pages/<TênMànHình>/<TênMànHình>.tsx` với CSS cùng thư mục nếu cần. Các phần riêng của Products như `ProductList` và `ProductFormModal` nằm cạnh `Products.tsx`. Đặt thành phần dùng ở nhiều màn hình như `Avatar` trong `src/component`.
- Đặt `src/type/product.type.ts` cho kiểu dữ liệu và `src/mock-data/products.ts` cho bộ dữ liệu 300 sản phẩm. Đặt bộ dữ liệu Overview trong `src/mock-data/overview.ts` để chuyển kỳ biểu đồ bằng props. Tái sử dụng các file chart đã có trong `src/component/chart` và định nghĩa kiểu dùng chung trong `src/type/chart.type.ts` khi các chart có phần giao nhau.

## 2. Design token và asset

Định nghĩa token trong `src/index.css` bằng `@theme` của Tailwind v4. Dùng nhóm token theo vai trò để layout, form, bảng, SVG và biểu đồ chia sẻ cùng một nguồn giá trị. Đối chiếu giá trị với Figma khi triển khai. Các mã bên dưới là điểm xuất phát từ repo.

| Nhóm | Token cần có | Cách dùng |
| --- | --- | --- |
| Màu chính và chữ | `--color-primary`, `--color-primary-hover`, `--color-text-primary`, `--color-text-muted`, `--color-border` | Ánh xạ từ blue `#1C64F2`, ink `#212529`, gray `#6B7280` và lightgray `#E5E7EB` hiện có. Dùng cho button, link, nhãn, icon và đường kẻ. |
| Bề mặt | `--color-page`, `--color-surface`, `--color-surface-subtle`, `--color-surface-hover`, `--color-selected`, `--color-overlay` | Nền app, card, form, hàng hover/selected và lớp phủ modal. |
| Trạng thái | `--color-focus`, `--color-danger`, `--color-success`, `--color-warning` cùng màu nền dịu tương ứng | Focus ring, nút xóa, badge trạng thái và đường chỉ vị trí thả sản phẩm. |
| Font và chữ | `--font-sans`, `--text-label`, `--text-body`, `--text-section-title`, `--text-metric` | Kiểm tra font hiển thị thực tế, đồng bộ cỡ chữ, line-height và weight giữa các page. Dùng token theo cấp của nội dung. |
| Hình khối và layout | `--radius-control`, `--radius-card`, `--radius-dialog`, `--shadow-card`, `--shadow-dialog`, token spacing, chiều rộng sidebar và chiều cao header | Dùng cho card, control, modal và khoảng cách giữa các khối. Dùng thang spacing chung cho padding/gap. |
| Biểu đồ | `--color-chart-1`, `--color-chart-2`, các màu tiếp theo, `--color-chart-grid`, `--color-chart-label` | Dùng cho series, gradient, trục, tooltip và legend. Đọc giá trị token đã resolve từ CSS để truyền vào ECharts. |
| Responsive | `--breakpoint-tablet` 48rem, `--breakpoint-desktop` 64rem | Giá trị đề xuất cho tablet và desktop. Dùng tên breakpoint trong utility Tailwind và đồng bộ media query nếu cần chuyển bố cục. |

- Repo đã cấu hình `vite-plugin-svgr` và TypeScript declaration. Chuyển các SVG dùng trong giao diện sang `import Icon from '…svg?react'`, render trực tiếp `<Icon />`. Đổi `fill` có màu của icon đơn sắc sang `currentColor`, đổi `stroke` có màu của icon nét sang `currentColor` và giữ `fill="none"`. Với SVG có path trắng dùng làm chi tiết âm hoặc logo nhiều màu, kiểm tra hình sau khi chuyển để giữ được đường nét và độ tương phản theo thiết kế.
- Điều khiển màu SVG qua token màu chữ ở button/link như default, hover, active, focus và disabled. Icon trang trí dùng `aria-hidden`. Button chỉ có icon cần tên truy cập.
- Dùng đúng asset có trong repo là `src/assets/mock-avatar.png` cho avatar trong header, profile, feed, Latest Customers và Settings. `products.ts` export một bộ ảnh dùng chung gồm `mock-product-1.png`, `mock-product-2.png`, `mock-product-3.png`. Nếu asset đính kèm bài viết trong Profile chưa có file riêng, dùng preview mock đúng tỷ lệ và bổ sung asset thiết kế khi có bản export.

## 3. ECharts theo format hiện tại

Mỗi loại biểu đồ có component riêng nhận props. Page truyền mock data, nhãn và callback. Component chart tạo `EChartsOption` và render bằng `echarts-for-react`. Trong kế hoạch này, ECharts đảm nhiệm các khối biểu đồ Overview. Các bảng dữ liệu như Products, Transactions, Order History và Recent Devices dùng HTML để giữ ngữ nghĩa hàng/cột, hỗ trợ checkbox, nút thao tác và kéo thả.

- Hoàn thiện `LineChart.tsx`, giữ tương thích với `data`, `xaxis`, `width`, `height`, `color`, `smooth`, `dot`, `stacked` hiện tại. Bổ sung màu theo series và tuỳ chọn hiển thị area nếu cần. Sales truyền hai series và đổi `xaxis` cùng dữ liệu khi chọn Year, Month hoặc Day. Mini chart dạng đường dùng lại component này.
- Hoàn thiện `BarChart.tsx` nhận `categories`, `series`, `height`, `orientation` và cờ hiển thị trục. Dùng cho hai thẻ cột mini và thanh Sessions by country, truyền màu từ token.
- Thêm `MapChart.tsx` nhận dữ liệu quốc gia và trạng thái quốc gia đang chọn. Dùng GeoJSON cục bộ có nguồn và điều khoản sử dụng rõ ràng, đăng ký bằng `registerMap`. Chọn quốc gia trên map hoặc danh sách cập nhật chung một state.
- Thêm `DonutChart.tsx` nhận `data` dạng `{ name, value }[]`, kích thước và màu. Dùng cho Sessions by device, chuyển vị trí legend theo chiều rộng thẻ.
- Dùng `width: '100%'` trong container `min-w-0` có chiều cao theo breakpoint. Kiểm tra ECharts co giãn khi sidebar mở/đóng và khi card chuyển cột. Dùng `autoResize` của wrapper trước, thêm gọi `resize()` nếu kiểm thử thấy kích thước container chưa cập nhật. Trên mobile giảm số nhãn trục x bằng interval và giữ tooltip đầy đủ.

## 4. Products và kéo thả chèn vào giữa

### Dữ liệu và state UI

- Export một danh sách 300 sản phẩm từ `src/mock-data/products.ts` với dữ liệu ổn định giữa các lần tải trang. Mỗi sản phẩm có `id` nội bộ duy nhất, `code` hiển thị, `name`, `technology`, `category`, `brand`, `price` và dòng phụ nếu cần. Dùng `id` cho React key, checkbox và dnd-kit vì tên hoặc mã hiển thị có thể trùng. Export `sharedProductDetails` duy nhất cho ô Details và một bộ ba ảnh dùng chung. Form lấy các trường còn lại theo sản phẩm đã chọn.
- `Products.tsx` sở hữu danh sách có thứ tự, từ khoá, trang hiện tại, tập ID đang chọn và chế độ modal. Mọi sửa đổi nằm trong React state và reset khi tải lại.
- Modal mở từ Add product hoặc Edit item. Save cập nhật thông tin từng sản phẩm, Delete product xóa mục đang sửa trong state. Details hiển thị cùng một nội dung và mỗi lần mở form bắt đầu với cùng ba ảnh. Nút thùng rác dưới thumbnail có thể ẩn ảnh trong bản xem của lần mở đó. `Drop files to upload` chỉ dựng hình, gồm viền nét đứt, icon và text. Form dùng dialog có focus trap, đóng bằng Escape hoặc nút X và trả focus về nút đã mở.

### Phân trang 20 sản phẩm

- Lọc trên toàn bộ danh sách mock, sau đó lấy tối đa 20 sản phẩm theo trang hiện tại. Toolbar có mũi tên Previous/Next và nhãn khoảng kết quả theo Figma. Khi đổi từ khóa, trở về trang đầu. Sau khi xóa, giới hạn trang theo số kết quả còn lại.
- Toolbar và bảng chiếm toàn bộ chiều ngang Outlet. Bảng giữ các đường kẻ giữa dòng và cuộn ngang trong vùng riêng khi viewport hẹp.

### Cách thực hiện reorder

1. Đặt một `DndContext` quanh danh sách Products. Mỗi dòng dùng `useDraggable` theo `id`, gắn listener vào một drag handle có nhãn truy cập. Dùng sensor chuột với ngưỡng di chuyển, sensor cảm ứng với độ trễ và `touch-action` chỉ trên handle, cùng `KeyboardSensor`. Checkbox và Edit item vẫn thao tác độc lập.
2. Dùng `useDroppable` cho các vị trí trước dòng đầu, giữa từng cặp dòng và sau dòng cuối cùng đang hiển thị. ID của slot dựa trên ID của sản phẩm kề vị trí đó. Dùng slot trong `tr` với `td colSpan` và đặt vùng bắt thả chồng lên đường kẻ giữa các dòng. Giữ vùng bắt thả đủ rộng và có kích thước ổn định khi kéo. `DragOverlay` hiển thị sản phẩm đang kéo và slot trúng hiện đường viền màu token. Trong lúc hover, thứ tự gốc cố định để slot đứng yên.
3. Với chuột và cảm ứng, xác định slot bằng vị trí con trỏ nằm trong vùng bắt thả. Với bàn phím, nhấn Space để nhấc, mũi tên lên/xuống di chuyển đến các slot hợp lệ, Space để thả, Escape để hủy. Coordinate getter cho bàn phím duyệt danh sách slot đã đo, bỏ qua hai slot sát vị trí ban đầu vì chúng cho cùng thứ tự. Bật cuộn theo vùng danh sách và thông báo tên sản phẩm cùng vị trí dự kiến cho screen reader.
4. `onDragEnd` kiểm tra slot và các ID tham chiếu. Cập nhật state theo hàm, lấy sản phẩm ra khỏi danh sách gốc rồi tìm index mới theo ID của sản phẩm kế tiếp. Với slot cuối vùng đang hiển thị, chèn ngay sau sản phẩm cuối trong vùng đó. Ví dụ, trên trang đầu, thả cuối vùng sẽ chèn trước sản phẩm thứ 21 khi danh sách chưa được lọc. Các mục bị ẩn bởi tìm kiếm hoặc chưa render giữ thứ tự tương đối. Nếu thứ tự các mục nhìn thấy không đổi, giữ nguyên cả danh sách. Ví dụ, kéo `D` vào giữa `A` và `B` tạo `A, D, B, C`. Thả ngoài vùng, hủy kéo hoặc thả lại chỗ cũ giữ thứ tự hiện tại.
5. Reorder hoạt động trong trang hiện tại, kể cả khi đang lọc. Khóa chuyển trang và lọc trong lúc kéo để giữ vị trí thả ổn định. Khi trang chỉ có một sản phẩm, ẩn drag handle.

## 5. Dynamic — responsive và trạng thái tương tác

Các quy tắc dưới đây là đề xuất cho viewport nhỏ dựa trên sáu frame desktop. Tablet bắt đầu ở 768px và desktop bắt đầu ở 1024px. Đối chiếu desktop với kích thước frame của từng màn hình khi chỉnh spacing và tỷ lệ cột.

| Vùng giao diện | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Header và Sidebar | Header `flex-row`, search mở sẵn, sidebar có nhãn và submenu. Main content `flex-1 min-w-0`. | Sidebar chuyển thành drawer mở bằng nút Menu, search thu hẹp. | Giữ logo, Menu, notification và avatar trong hàng đầu. Icon Search mở ô tìm kiếm ở hàng hai, tự focus. Drawer mở từ trái, chọn route hoặc nhấn Escape để đóng. |
| Overview — Sales và KPI | Sales heading và Year/Month/Day nằm cùng hàng. Ba KPI trên một hàng. | Sales vẫn cùng hàng khi đủ chỗ. KPI grid hai cột. | Sales header `flex-col`, bộ chọn kỳ giữ ba nút nằm một hàng. KPI một cột, mini chart giảm chiều cao để vừa card. |
| Overview — Sessions và Transactions | Map và thanh quốc gia ở cột rộng, Latest Customers và donut ở cột hẹp. | Map và thanh quốc gia chiếm trọn hàng. Latest Customers và donut chia hai cột. | Xếp map, danh sách quốc gia, customers và donut theo một cột. Đưa legend donut xuống dưới. Transactions cuộn ngang trong wrapper, với nhãn và trạng thái đầy đủ. |
| Products — toolbar | Search và nhóm icon ở trái, Add product và phân trang ở phải. | Toolbar tự xuống dòng nếu thiếu chỗ. | Search chiếm trọn hàng, nhóm icon, Add product và phân trang tự xuống dòng. |
| Products — danh sách | Bảng chiếm trọn chiều ngang Outlet, drag handle cạnh checkbox và Edit item cuối dòng. | Giữ bảng, cuộn ngang trong vùng riêng nếu cần. | Bảng cuộn ngang trong vùng riêng, dùng chung thứ tự và logic kéo thả với desktop. |
| Edit Product | Modal giữa màn hình, nhóm field đầu `grid-cols-2`, Details và upload chiếm toàn chiều rộng. | Vẫn hai cột nếu đủ chỗ. Modal giới hạn chiều cao theo viewport, cuộn trong body của dialog. | Field grid một cột. Modal gần toàn màn hình, dùng `100dvh` làm giới hạn, chỉ cuộn body. Thumbnail tự xuống dòng. Đặt Save/Delete ở footer luôn thấy được, xếp dọc nếu hai nút không còn vừa. |
| User Profile | Cột thông tin cá nhân, feed, Experience/Education. | Hai cột. Thông tin cá nhân, Experience và Education ở cột trái. Feed ở cột phải. | Một cột theo thứ tự thông tin cá nhân → feed → Experience/Education. Có thể gập phần liên hệ, About me và Skills vào mục About để ưu tiên feed. Ảnh đính kèm tự xuống một cột khi hẹp. |
| Settings | Hai cột card như Figma. Recent Devices chiếm toàn chiều rộng. | Đưa các nhóm card về một cột, giữ form nội bộ hai cột. | Form một cột, nút Update xuống hàng riêng. Switch nằm cuối mỗi mục, mô tả tự wrap. Recent Devices cuộn ngang trong khung riêng. |
| Billing | Plan và Order History cùng hàng. General information có hai cột field và vùng Info bên cạnh. Card details chia hai cột. | Order History xuống dưới Plan. Info chuyển xuống dưới và kéo ngang cả form. | General information và Card details mỗi nhóm một cột. Các nút trên thẻ Plan `flex-wrap` rồi chuyển `flex-col` nếu thiếu chỗ. Order History tự cuộn ngang. |

- Dùng CSS/Tailwind để đổi cột, xuống dòng và ẩn/hiện điều khiển. Products dùng một bảng qua các breakpoint. Giữ trang hiện tại, lựa chọn và modal khi đổi viewport.
- Toggle Settings, menu, bộ chọn kỳ Sales, chọn quốc gia, search, checkbox và thao tác Products phản hồi ngay trong UI. Profile có thể đổi trạng thái like bằng state của bài viết. Các form Settings và Billing dùng dữ liệu mẫu và state giao diện. Các thao tác liên quan đến tài khoản, mật khẩu, thanh toán và upload chỉ mô phỏng ở mức UI.

## 6. Thứ tự triển khai và tiêu chí nghiệm thu

1. Chốt token, chuyển SVG sang SVGR, hoàn thiện `MainLayout` và route. Đối chiếu header, sidebar, font, card và các màu trạng thái trên hai frame có bố cục khác nhau.
2. Dựng Products và modal với 300 sản phẩm mock. Kết nối tìm kiếm, chọn dòng, phân trang 20 mục và Save/Delete trong state. Kiểm tra nút trước/sau, giới hạn trang cuối và đặt lại trang khi đổi từ khóa. Kiểm tra mọi sản phẩm mở ra cùng Details và ba ảnh mẫu, vùng upload đứng độc lập với thao tác reorder.
3. Thêm kéo thả Products trên bảng. Kiểm thử đầu/cuối trang, kéo lên/xuống vào giữa hai mục, thả ngoài, Escape, trang thứ hai và danh sách đang lọc. Kiểm tra bàn phím, thao tác chạm, chọn checkbox và Edit item.
4. Hoàn thiện Overview, User Profile, Settings và Billing. Kiểm tra props biểu đồ khi đổi kỳ, thay đổi kích thước container, tooltip ở mobile và điều hướng active giữa các route.
5. Chạy `npm run lint` và `npm run build`. So sánh từng route và modal với frame desktop tương ứng. Kiểm tra thêm tại 320, 390, 768 và 1024px, gồm chiều rộng ngay trước và sau mỗi breakpoint. Kiểm tra không tràn ngang toàn trang, modal cuộn được, menu đóng đúng và các trạng thái hover/focus/selected dùng đúng token.
