import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Layout, 
  FileText, 
  UserCircle, 
  Edit3, 
  CheckCircle2, 
  Clock, 
  DollarSign, 
  MessageCircle, 
  Send,
  Star,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    icon: <Layout className="w-8 h-8 text-primary" />,
    title: "Làm slide thuyết trình",
    desc: "Thiết kế PowerPoint/Canva chuyên nghiệp, bắt mắt.",
    benefits: ["Thiết kế đẹp", "Nội dung rõ ràng", "Giao nhanh đúng deadline"]
  },
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: "Viết đơn xin thực tập",
    desc: "Hỗ trợ soạn thảo đơn xin thực tập chuẩn chỉnh, thuyết phục.",
    benefits: ["Đúng form mẫu", "Ngôn ngữ chuyên nghiệp", "Tăng tỷ lệ được nhận"]
  },
  {
    icon: <UserCircle className="w-8 h-8 text-primary" />,
    title: "Thiết kế CV chuyên nghiệp",
    desc: "Tạo CV ấn tượng giúp bạn nổi bật trong mắt nhà tuyển dụng.",
    benefits: ["Layout hiện đại", "Tối ưu ATS", "Thể hiện chất riêng"]
  },
  {
    icon: <Edit3 className="w-8 h-8 text-primary" />,
    title: "Chỉnh sửa CV",
    desc: "Tối ưu hóa CV cũ của bạn để phù hợp với từng vị trí ứng tuyển.",
    benefits: ["Sửa lỗi trình bày", "Nâng cấp nội dung", "Tư vấn từ khóa"]
  },
  {
    icon: <Send className="w-8 h-8 text-primary" />,
    title: "Viết nội dung thuyết trình",
    desc: "Soạn kịch bản, nội dung chi tiết cho bài nói của bạn.",
    benefits: ["Logic chặt chẽ", "Dễ nhớ, dễ trình bày", "Đúng trọng tâm"]
  },
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "Dịch vụ hỗ trợ khác",
    desc: "Bất cứ việc gì liên quan đến học tập mà bạn đang cần gấp.",
    benefits: ["Linh hoạt theo yêu cầu", "Bảo mật thông tin", "Hỗ trợ 24/7"]
  }
];

const painPoints = [
  {
    title: "Deadline dí sát giờ",
    desc: "Chỉ còn vài tiếng nữa là thuyết trình mà slide vẫn chưa đâu vào đâu? Đừng lo!"
  },
  {
    title: "Mù công nghệ, ngại làm slide",
    desc: "Nội dung thì có mà không biết làm sao cho đẹp, cho chuyên nghiệp để lấy điểm A?"
  },
  {
    title: "Lần đầu viết CV/Đơn thực tập",
    desc: "Không biết bắt đầu từ đâu, viết gì cho ngầu để doanh nghiệp gật đầu cái rụp?"
  },
  {
    title: "Hồ sơ nhìn 'phèn' quá",
    desc: "Bạn có năng lực nhưng hồ sơ trình bày chưa tới, làm mất đi cơ hội quý giá?"
  }
];

const whyUs = [
  { icon: <Clock className="w-6 h-6" />, text: "Làm nhanh – Tuyệt đối đúng deadline" },
  { icon: <Star className="w-6 h-6" />, text: "Thiết kế chuyên nghiệp, sáng tạo" },
  { icon: <DollarSign className="w-6 h-6" />, text: "Giá cực mềm, chuẩn sinh viên" },
  { icon: <Edit3 className="w-6 h-6" />, text: "Hỗ trợ chỉnh sửa đến khi hài lòng" },
  { icon: <CheckCircle2 className="w-6 h-6" />, text: "Bảo mật thông tin khách hàng" }
];

const steps = [
  { num: "01", title: "Liên hệ gửi yêu cầu", desc: "Inbox Messenger hoặc Zalo yêu cầu của bạn." },
  { num: "02", title: "Báo giá nhanh", desc: "Tụi mình sẽ xem xét và báo giá 'hạt dẻ' ngay." },
  { num: "03", title: "Tiến hành thực hiện", desc: "Team bắt tay vào xử lý deadline cho bạn." },
  { num: "04", title: "Gửi file hoàn chỉnh", desc: "Nhận file qua mail/zalo hoặc nhận bản in tận tay." }
];

const testimonials = [
  { name: "Anh Tuấn", major: "K45 Quản trị Kinh doanh", text: "Slide đẹp xuất sắc, thầy cô khen quá trời. Cứu mình một bàn thua trông thấy sát giờ thuyết trình!" },
  { name: "Minh Thư", major: "K46 Kế toán", text: "CV làm xong nhìn chuyên nghiệp hẳn, mình nộp đơn thực tập là được gọi đi phỏng vấn ngay. Cảm ơn team!" },
  { name: "Hoàng Nam", major: "K44 Marketing", text: "Giá rẻ mà làm có tâm cực kỳ, sửa đi sửa lại mấy lần vẫn vui vẻ. Sẽ ủng hộ dài dài!" }
];

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/10 selection:text-primary bg-paper relative">
      {/* Modern Background Texture & Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
      </div>
      {/* Header/Nav */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 bg-white/70 backdrop-blur-xl px-6 py-4 flex justify-between items-center rounded-2xl border border-white/40 shadow-xl shadow-slate-200/20">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20">
            <Zap className="text-secondary w-6 h-6 fill-secondary" />
          </div>
          <span className="font-black text-xl tracking-tighter text-transparent bg-clip-text bg-linear-to-r from-primary to-accent animate-gradient uppercase">Gấp Là Gặp</span>
        </div>
        <div className="hidden md:flex gap-8 font-bold text-slate-600 text-xs uppercase tracking-widest">
          <a href="#dich-vu" className="hover:text-primary transition-all">Dịch vụ</a>
          <a href="#tai-sao" className="hover:text-primary transition-all">Tại sao chọn</a>
          <a href="#quy-trinh" className="hover:text-primary transition-all">Quy trình</a>
        </div>
        <a href="#dat-dich-vu" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-accent transition-all shadow-lg shadow-primary/20 text-xs uppercase tracking-wider">
          Đặt ngay
        </a>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 md:pt-48 pb-16 md:pb-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-secondary/20 text-primary font-bold text-sm border border-secondary/30">
              🚀 Dành riêng cho sinh viên HUE
            </div>
            <h1 className="text-2xl sm:text-5xl md:text-7xl font-black text-primary leading-tight mb-2 md:mb-6 tracking-tight">
              Gấp Là Gặp
            </h1>
            <p className="text-sm sm:text-2xl md:text-3xl font-bold text-slate-700 mb-3 md:mb-8 italic leading-tight">
              "Deadline dí, tụi tôi xử lý."
            </p>
            <p className="hidden sm:block text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Dịch vụ hỗ trợ sinh viên HUE xử lý nhanh các công việc học tập và hồ sơ khi deadline cận kề. Đừng để deadline làm bạn mất ngủ!
            </p>
            <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
              <a href="#dat-dich-vu" className="group bg-primary text-white px-3 py-2 md:px-8 md:py-4 rounded-xl md:rounded-2xl font-black text-xs md:text-lg hover:bg-accent transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-1 md:gap-2">
                Đặt ngay <ArrowRight className="w-3 h-3 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#dich-vu" className="bg-white/80 backdrop-blur-sm text-primary border border-primary/10 px-3 py-2 md:px-8 md:py-4 rounded-xl md:rounded-2xl font-black text-xs md:text-lg hover:bg-white transition-all flex items-center justify-center">
                Dịch vụ
              </a>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-secondary/30 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            <img 
              src="https://iili.io/qnnBJpe.png" 
              alt="Trường Đại học Kinh tế - Đại học Huế" 
              className="rounded-xl md:rounded-3xl shadow-2xl border-2 md:border-4 border-white rotate-2 hover:rotate-0 transition-transform duration-500 object-cover h-[150px] sm:h-[250px] md:h-[400px] w-full"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Pain Points - High Contrast Section */}
      <section className="py-24 md:py-32 px-6 bg-white border-y border-slate-200 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] -z-0"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter text-slate-900">
                  Nỗi lo <br /> <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent animate-gradient">thường trực?</span>
                </h2>
                <p className="text-slate-600 text-xl max-w-md leading-relaxed mb-12">
                  Chúng mình biết sinh viên HUE đang phải đối mặt với những áp lực kinh khủng nào. Bạn không cô đơn!
                </p>
                <div className="hidden md:block">
                  <div className="w-20 h-1 bg-primary mb-4"></div>
                  <p className="text-sm font-black uppercase tracking-[0.3em] text-slate-400">Scroll to explore</p>
                </div>
              </motion.div>
            </div>

            <div className="space-y-4">
              {painPoints.map((point, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:border-primary/30 hover:shadow-xl transition-all duration-500 cursor-default"
                >
                  <div className="flex items-start gap-6">
                    <span className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-slate-300 to-slate-200 group-hover:from-primary group-hover:to-accent animate-gradient transition-all duration-500">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-primary transition-colors duration-500">
                        {point.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services - Paper Background for Contrast with White Cards */}
      <section id="dich-vu" className="py-24 md:py-32 px-6 relative overflow-hidden bg-paper border-y border-slate-200">
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-5 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest border border-primary/20"
            >
              Our Premium Services
            </motion.div>
            <h2 className="text-4xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
              Dịch vụ <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent animate-gradient">siêu tốc</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
              Chúng tôi mang đến sự an tâm tuyệt đối cho hành trình học tập của bạn với quy trình xử lý chuyên nghiệp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative group"
              >
                <div className="relative h-full bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 shadow-md hover:shadow-2xl hover:border-primary/20 hover:-translate-y-1 transition-all duration-500 flex flex-col overflow-hidden">
                  <div className="mb-8 relative inline-block">
                    <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      {service.icon}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-500 mb-8 text-base leading-relaxed flex-grow">
                    {service.desc}
                  </p>

                  <div className="space-y-4 mb-8">
                    {service.benefits.map((benefit, j) => (
                      <div key={j} className="flex items-center gap-3 text-sm font-semibold text-slate-600">
                        <div className="w-5 h-5 rounded-lg bg-primary/5 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                        </div>
                        {benefit}
                      </div>
                    ))}
                  </div>

                  <button className="w-full py-4 rounded-xl bg-slate-50 text-primary font-bold text-base border border-slate-100 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 flex items-center justify-center gap-2">
                    Tìm hiểu thêm <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - White Background */}
      <section id="tai-sao" className="py-16 md:py-24 px-6 relative overflow-hidden bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-2 gap-4 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl md:text-5xl font-black mb-4 md:mb-8 leading-tight text-slate-900">Tại sao chọn <br/><span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent animate-gradient inline-block mt-1 md:mt-2">Gấp Là Gặp?</span></h2>
            <div className="grid gap-2 md:gap-4">
              {whyUs.map((item, i) => (
                <div key={i} className="flex items-center gap-2 md:gap-4 p-2 md:p-4 rounded-xl md:rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <div className="scale-75 md:scale-100">{item.icon}</div>
                  </div>
                  <span className="text-xs md:text-lg font-bold text-slate-700">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative p-6 md:p-10 bg-linear-to-br from-primary via-blue-700 to-accent rounded-3xl md:rounded-[40px] text-white shadow-2xl shadow-primary/30"
          >
            <div className="text-center mb-6 md:mb-10">
              <div className="text-4xl md:text-7xl mb-4 animate-bounce">🚀</div>
              <h3 className="text-xl md:text-4xl font-black mb-4">Cam kết vàng</h3>
              <p className="hidden md:block text-white/90 italic text-lg leading-relaxed">"Tụi mình hiểu cái cảm giác deadline dí nó thốn cỡ nào. Yên tâm giao phó, tụi mình sẽ 'cứu' bạn ngoạn mục!"</p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:gap-6">
              <div className="bg-white/20 backdrop-blur-md p-4 md:p-8 rounded-2xl md:rounded-3xl text-center border border-white/30 shadow-inner">
                <div className="text-2xl md:text-5xl font-black text-secondary mb-1">100%</div>
                <div className="text-[10px] md:text-sm text-white/80 uppercase tracking-widest font-bold">Đúng hạn</div>
              </div>
              <div className="bg-white/20 backdrop-blur-md p-4 md:p-8 rounded-2xl md:rounded-3xl text-center border border-white/30 shadow-inner">
                <div className="text-2xl md:text-5xl font-black text-secondary mb-1">500+</div>
                <div className="text-[10px] md:text-sm text-white/80 uppercase tracking-widest font-bold">Dự án</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process - Paper Background for Contrast with White Cards */}
      <section id="quy-trinh" className="py-24 px-6 relative overflow-hidden bg-paper border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 tracking-tight text-transparent bg-clip-text bg-linear-to-r from-primary to-accent animate-gradient">Quy trình làm việc</h2>
            <p className="text-slate-500 text-lg">Đơn giản, nhanh chóng, không rườm rà</p>
          </div>
          
          <div className="relative p-8 md:p-16 bg-white rounded-[3rem] border border-slate-200 shadow-2xl shadow-slate-200/50">
            <div className="grid md:grid-cols-4 gap-12 relative">
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-linear-to-r from-primary/5 via-primary/20 to-primary/5 -z-0"></div>
              
              {steps.map((step, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center group relative z-10"
                >
                  <div className="w-20 h-20 rounded-2xl bg-white border border-slate-100 flex items-center justify-center mx-auto mb-8 group-hover:border-primary transition-all duration-500 shadow-xl shadow-slate-200/50">
                    <span className="text-2xl font-black text-transparent bg-clip-text bg-linear-to-r from-primary to-accent animate-gradient">{step.num}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm font-medium">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Request Form - Contrasting Background */}
      <section id="dat-dich-vu" className="py-16 md:py-24 px-6 relative bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <h2 className="text-4xl font-black mb-6 text-transparent bg-clip-text bg-linear-to-r from-primary to-accent animate-gradient">Gửi yêu cầu dịch vụ</h2>
              <p className="text-lg text-slate-600 mb-8">Điền thông tin bên dưới, tụi mình sẽ liên hệ lại báo giá và tư vấn ngay trong vòng 5-10 phút!</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Hotline / Zalo</div>
                    <div className="text-primary font-black text-xl">0787617262</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Send className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Email</div>
                    <div className="text-primary font-bold">dichvu@gaplagap.net</div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 rounded-[32px] shadow-xl border border-slate-100"
            >
              <form className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Họ và tên</label>
                    <input type="text" placeholder="Nguyễn Văn A" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Số điện thoại / Zalo</label>
                    <input type="tel" placeholder="0905 xxx xxx" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Loại dịch vụ</label>
                  <select className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none">
                    <option>Làm slide thuyết trình</option>
                    <option>Viết đơn xin thực tập</option>
                    <option>Thiết kế CV chuyên nghiệp</option>
                    <option>Chỉnh sửa CV</option>
                    <option>Viết nội dung thuyết trình</option>
                    <option>Dịch vụ khác</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Yêu cầu chi tiết (Deadline khi nào?)</label>
                  <textarea rows={4} placeholder="Mô tả ngắn gọn yêu cầu của bạn..." className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"></textarea>
                </div>
                <button type="button" className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg hover:bg-accent transition-all shadow-lg shadow-primary/20">
                  Gửi yêu cầu ngay
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-transparent bg-clip-text bg-linear-to-r from-primary to-accent animate-gradient">Feedback từ "đồng môn"</h2>
            <p className="text-slate-500">Hàng trăm sinh viên đã vượt qua deadline thành công</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />)}
                </div>
                <p className="text-slate-700 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.major}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-24 px-6">
        <div className="max-w-5xl mx-auto bg-linear-to-r from-primary to-accent rounded-[32px] md:rounded-[40px] p-10 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/30">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <Zap className="absolute top-10 left-10 w-24 h-24 md:w-32 md:h-32 rotate-12" />
            <Zap className="absolute bottom-10 right-10 w-24 h-24 md:w-32 md:h-32 -rotate-12" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Deadline đang dí?</h2>
          <p className="text-lg md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Đừng để áp lực làm bạn mệt mỏi. Liên hệ ngay với Gấp Là Gặp để được hỗ trợ nhanh nhất!
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a href="#dat-dich-vu" className="w-full sm:w-auto bg-secondary text-primary px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-xl shadow-black/20 flex justify-center items-center gap-2">
              Đặt dịch vụ ngay <ArrowRight className="w-6 h-6" />
            </a>
            <div className="flex gap-4 w-full sm:w-auto justify-center">
              <button className="flex-1 sm:flex-none bg-white/10 hover:bg-white/20 backdrop-blur-sm p-5 rounded-2xl transition-all border border-white/20 flex justify-center">
                <MessageCircle className="w-8 h-8" />
              </button>
              <button className="flex-1 sm:flex-none bg-white/10 hover:bg-white/20 backdrop-blur-sm p-5 rounded-2xl transition-all border border-white/20 flex justify-center">
                <Send className="w-8 h-8" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Zap className="text-secondary w-5 h-5 fill-secondary" />
            </div>
            <span className="font-bold text-lg tracking-tight text-primary">Gấp Là Gặp</span>
          </div>
          <div className="flex flex-col items-center gap-4 text-slate-500 text-sm">
            <div className="flex flex-wrap justify-center gap-6 font-bold text-slate-700">
              <span className="flex items-center gap-2"><MessageCircle className="w-4 h-4 text-primary" /> 0787617262</span>
              <span className="flex items-center gap-2"><Send className="w-4 h-4 text-primary" /> dichvu@gaplagap.net</span>
            </div>
            <div>© 2024 Gấp Là Gặp. Dành cho sinh viên HUE với ❤️</div>
          </div>
          <div className="flex gap-6 text-slate-400">
            <a href="#" className="hover:text-primary transition-colors">Facebook</a>
            <a href="#" className="hover:text-primary transition-colors">Zalo</a>
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
