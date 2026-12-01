/* Dữ liệu mẫu và lớp lưu trữ LocalStorage cho đồ án */
const DB = {
  read(key, fallback=[]) { try { const v=localStorage.getItem("fh_"+key); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
  write(key, value) { localStorage.setItem("fh_"+key, JSON.stringify(value)); },
  seed() {
    if (!localStorage.getItem("fh_users")) {
      this.write("users",[
        {id:"u1",name:"Minh Anh",email:"freelancer@demo.com",password:"123456",role:"freelancer",title:"UI/UX Designer",skills:["Figma","UI Design","Prototyping"],bio:"Thiết kế trải nghiệm số tinh tế, tập trung vào người dùng.",rating:4.9},
        {id:"u2",name:"Công ty Nova",email:"business@demo.com",password:"123456",role:"business",company:"Nova Digital",bio:"Đội ngũ sản phẩm số và giải pháp công nghệ."},
        {id:"u3",name:"Quản trị viên",email:"admin@demo.com",password:"123456",role:"admin"}
      ]);
    }
    if (!localStorage.getItem("fh_projects")) this.write("projects",[
      {id:"p1",title:"Thiết kế website thương mại điện tử",company:"Nova Digital",owner:"u2",category:"Thiết kế",budget:8000000,deadline:"2026-12-25",type:"fixed",description:"Thiết kế giao diện website bán hàng hiện đại, tối ưu trải nghiệm trên desktop và mobile.",skills:["Figma","UI/UX","Responsive"],status:"Đang tuyển",created:"2026-12-01"},
      {id:"p2",title:"Xây dựng landing page giới thiệu sản phẩm",company:"Mây Studio",owner:"u2",category:"Lập trình",budget:5000000,deadline:"2026-12-20",type:"fixed",description:"Phát triển landing page tốc độ cao, có form liên hệ và tối ưu SEO cơ bản.",skills:["HTML","CSS","JavaScript"],status:"Đang tuyển",created:"2026-12-01"},
      {id:"p3",title:"Viết nội dung SEO cho blog công nghệ",company:"TechToday",owner:"u2",category:"Viết nội dung",budget:2500000,deadline:"2026-12-30",type:"fixed",description:"Viết 10 bài blog chuẩn SEO, có nghiên cứu từ khóa và cấu trúc rõ ràng.",skills:["SEO","Content","Research"],status:"Đang tuyển",created:"2026-12-01"}
    ]);
    if (!localStorage.getItem("fh_services")) this.write("services",[
      {id:"s1",title:"Tôi sẽ thiết kế UI/UX website chuyên nghiệp trên Figma",seller:"Minh Anh",owner:"u1",category:"Thiết kế",price:1500000,delivery:5,description:"Thiết kế giao diện website hiện đại, responsive và có prototype tương tác.",rating:4.9},
      {id:"s2",title:"Tôi sẽ xây dựng website bằng HTML, CSS và JavaScript",seller:"Minh Anh",owner:"u1",category:"Lập trình",price:2500000,delivery:7,description:"Website giới thiệu hoặc landing page chuẩn responsive, mã nguồn rõ ràng.",rating:5.0},
      {id:"s3",title:"Tôi sẽ viết bài chuẩn SEO theo yêu cầu",seller:"Minh Anh",owner:"u1",category:"Viết nội dung",price:350000,delivery:2,description:"Nội dung có nghiên cứu từ khóa, tiêu đề hấp dẫn và CTA phù hợp.",rating:4.8}
    ]);
    if (!localStorage.getItem("fh_applications")) this.write("applications",[]);
    if (!localStorage.getItem("fh_orders")) this.write("orders",[]);
    if (!localStorage.getItem("fh_reviews")) this.write("reviews",[]);
    if (!localStorage.getItem("fh_messages")) this.write("messages",[]);
    if (!localStorage.getItem("fh_notifications")) this.write("notifications",[]);
  }
};
DB.seed();
const money = n => new Intl.NumberFormat("vi-VN",{style:"currency",currency:"VND",maximumFractionDigits:0}).format(Number(n)||0);
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const initials = s => String(s||"FH").split(" ").map(x=>x[0]).slice(-2).join("").toUpperCase();
