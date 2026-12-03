// Ngân hàng câu hỏi Giải tích 1 - 352 câu trọng tâm đề cương + 180 câu biến tấu mới (Tổng 532 câu)
// Chuẩn hóa 16 phương pháp đồng bộ (Tối đa 1 phương pháp / câu), bỏ mẹo Casio
window.METHOD_CATALOG = [
  {
    "id": "c1_inf_alg",
    "chapter": 1,
    "name": "Giới hạn tại vô cùng, dạng ∞ - ∞ & Giới hạn một phía",
    "rule": "Với \\(x \\to \\pm\\infty\\): chia cả tử và mẫu cho số hạng trội nhất (lũy thừa bậc cao nhất hoặc hàm mũ cơ số lớn nhất); nếu có hiệu căn dạng \\(\\infty - \\infty\\) thì nhân liên hợp trước rồi mới rút bậc trội nhất. Với giới hạn một phía tại \\(x_0\\): xét dấu \\(x - x_0\\) rồi suy ra giới hạn của \\(e^{1/(x-x_0)}, \\arctan\\frac{1}{x-x_0}\\)."
  },
  {
    "id": "c1_vcb",
    "chapter": 1,
    "name": "Giới hạn 0/0 & So sánh, phần chính Vô cùng bé (VCB)",
    "rule": "Đưa về ẩn \\(u \\to 0\\) rồi thay đồng bộ bằng bảng VCB tương đương chuẩn: \\(\\sin u \\sim \\tan u \\sim \\arcsin u \\sim \\arctan u \\sim e^u - 1 \\sim \\ln(1+u) \\sim u\\), \\(1 - \\cos u \\sim \\frac{u^2}{2}\\), \\((1+u)^\\alpha - 1 \\sim \\alpha u\\), \\(a^u - 1 \\sim u\\ln a\\). Nếu các số hạng bậc thấp triệt tiêu trong tổng/hiệu, giữ thêm bậc kế tiếp từ khai triển chuẩn."
  },
  {
    "id": "c1_1inf",
    "chapter": 1,
    "name": "Giới hạn dạng mũ 1^∞",
    "rule": "Mọi giới hạn dạng \\(1^\\infty\\) đều đưa về duy nhất công thức: \\(\\lim u(x)^{v(x)} = e^L\\) với \\(L = \\lim (u(x) - 1)\\cdot v(x)\\), sau đó tính \\(L\\) bằng thay VCB tương đương (khi \\(x\\to x_0\\)) hoặc rút bậc lớn nhất (khi \\(x\\to\\infty\\))."
  },
  {
    "id": "c1_cont",
    "chapter": 1,
    "name": "Hàm số liên tục & Tìm tham số m, a",
    "rule": "Kiểm tra đúng một điều kiện chuẩn tại điểm ghép \\(x_0\\): \\(\\lim_{x\\to x_0^-} f(x) = \\lim_{x\\to x_0^+} f(x) = f(x_0)\\). Nếu hai giới hạn một phía khác nhau hoặc bằng \\(\\pm\\infty\\) thì kết luận ngay không tồn tại tham số."
  },
  {
    "id": "c2_deriv_diff",
    "chapter": 2,
    "name": "Đạo hàm cấp 1, Vi phân & Khả vi tại điểm ghép",
    "rule": "Tại điểm ghép \\(x_0\\) (hoặc chứa \\(|x-x_0|\\)): kiểm tra liên tục rồi tính đạo hàm một phía theo đúng định nghĩa \\(f'_\\pm(x_0) = \\lim_{x\\to x_0^\\pm}\\frac{f(x)-f(x_0)}{x-x_0}\\); khả vi \\(\\Leftrightarrow f'_-(x_0)=f'_+(x_0)\\) hữu hạn. Với vi phân biểu thức sơ cấp, dùng quy tắc hàm hợp và \\(dy = y'(x)dx,\\; d^2y = y''(x)dx^2\\)."
  },
  {
    "id": "c2_param_imp",
    "chapter": 2,
    "name": "Đạo hàm hàm tham số x(t), y(t) & Hàm ẩn F(x,y) = 0",
    "rule": "Luôn áp dụng trực tiếp bộ công thức chuẩn không khử tham số: \\(y'_x = \\frac{y'_t}{x'_t}\\) và \\(y''_{xx} = \\frac{(y'_x)'_t}{x'_t}\\). Với hàm ẩn \\(F(x,y)=0\\), tính đạo hàm hai vế theo \\(x\\) (hoặc dùng \\(y' = -\\frac{F'_x}{F'_y}\\))."
  },
  {
    "id": "c2_high_deriv",
    "chapter": 2,
    "name": "Đạo hàm cấp cao y^(n) & Công thức Leibniz",
    "rule": "Tách phân thức hữu tỉ về tổng các phân thức đơn giản \\(\\frac{1}{ax+b}\\) rồi áp dụng bảng công thức cấp \\(n\\) chuẩn (\\((e^{ax})^{(n)}=a^n e^{ax}\\), \\((\\frac{1}{ax+b})^{(n)}=\\frac{(-1)^n n! a^n}{(ax+b)^{n+1}}\\), \\((\\ln(ax+b))^{(n)}=\\frac{(-1)^{n-1}(n-1)! a^n}{(ax+b)^n}\\)); với tích đa thức nhân mũ/lượng giác dùng công thức Leibniz \\((uv)^{(n)}=\\sum_{k=0}^n C_n^k u^{(k)}v^{(n-k)}\\)."
  },
  {
    "id": "c2_lhop_taylor",
    "chapter": 2,
    "name": "Quy tắc L'Hospital & Khai triển Maclaurin - Taylor",
    "rule": "Với giới hạn vô định bậc cao (\\(0/0, \\infty/\\infty, 0\\cdot\\infty, \\infty-\\infty, 0^0, 1^\\infty\\)): đưa về \\(\\frac{0}{0}\\) hoặc \\(\\frac{\\infty}{\\infty}\\) (lấy \\(\\ln\\) nếu dạng mũ) rồi lấy đạo hàm tử và mẫu \\(\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}\\). Với tìm hệ số khai triển quanh \\(0\\), thay trực tiếp vào 5 chuỗi Maclaurin chuẩn (\\(e^u, \\sin u, \\cos u, \\ln(1+u), \\frac{1}{1-u}\\))."
  },
  {
    "id": "c3_indef_def",
    "chapter": 3,
    "name": "Nguyên hàm & Tích phân xác định chuẩn",
    "rule": "Chọn đúng một kỹ thuật theo cấu trúc hàm: (1) có dạng \\(f(u)u'dx\\) hoặc mẫu bậc hai \\(\\Rightarrow\\) đổi biến / đưa vào vi phân \\(du\\); (2) tích hai loại hàm khác nhau \\(\\Rightarrow\\) tích phân từng phần theo thứ tự ưu tiên đặt \\(u\\): Logarit – Lượng giác ngược – Đa thức – Mũ/Lượng giác; (3) phân thức hữu tỉ \\(\\Rightarrow\\) tách thành tổng các phân thức đơn giản."
  },
  {
    "id": "c3_imp_val",
    "chapter": 3,
    "name": "Tính giá trị Tích phân suy rộng (Loại 1 & Loại 2)",
    "rule": "Tìm nguyên hàm \\(F(x)\\) của hàm dưới dấu tích phân, rồi tính giới hạn tại cận suy rộng: loại 1 lấy \\(I = \\lim_{b\\to+\\infty}[F(x)]_a^b\\); loại 2 tại điểm kỳ dị \\(c\\) lấy \\(I = \\lim_{\\varepsilon\\to 0^+}[F(x)]_{c+\\varepsilon}^b\\). Giới hạn hữu hạn là giá trị tích phân; ra \\(\\pm\\infty\\) thì phân kỳ."
  },
  {
    "id": "c3_imp_conv1",
    "chapter": 3,
    "name": "Xét hội tụ Tích phân suy rộng loại 1 (cận ±∞)",
    "rule": "Khi \\(x\\to+\\infty\\), rút số hạng bậc trội nhất (hoặc dùng VCB với \\(\\frac{1}{x}\\to 0\\)) để so sánh với tích phân mẫu \\(\\int_a^{+\\infty}\\frac{dx}{x^\\alpha}\\): hội tụ \\(\\Leftrightarrow \\alpha > 1\\), phân kỳ \\(\\Leftrightarrow \\alpha \\le 1\\). Với dạng Bertrand \\(\\int_a^{+\\infty}\\frac{dx}{x\\ln^p x}\\), đổi biến \\(t=\\ln x\\) để đưa về chuẩn \\(p > 1\\)."
  },
  {
    "id": "c3_imp_conv2",
    "chapter": 3,
    "name": "Xét hội tụ Tích phân suy rộng loại 2 (điểm kỳ dị x₀)",
    "rule": "Xác định điểm kỳ dị \\(x_0\\), đặt \\(t = |x - x_0| \\to 0^+\\) rồi thay VCB tương đương để so sánh với tích phân mẫu \\(\\int_0^\\delta\\frac{dt}{t^\\alpha}\\): hội tụ \\(\\Leftrightarrow \\alpha < 1\\), phân kỳ \\(\\Leftrightarrow \\alpha \\ge 1\\)."
  },
  {
    "id": "c4_sum_comp",
    "chapter": 4,
    "name": "Tổng chuỗi & Chuỗi số dương (So sánh bậc / VCB)",
    "rule": "Tính tổng: dùng cấp số nhân \\(\\sum a q^n = \\frac{u_{\\text{đầu}}}{1-q}\\) (\\(|q|<1\\)) hoặc tách hiệu lồng nhau (telescoping). Xét hội tụ chuỗi dương không chứa \\(n!, a^n\\): thay VCB khi \\(\\frac{1}{n}\\to 0\\) hoặc rút bậc trội nhất để so sánh với chuỗi Riemann \\(\\sum\\frac{1}{n^\\alpha}\\) (hội tụ \\(\\Leftrightarrow \\alpha > 1\\))."
  },
  {
    "id": "c4_dal_cauchy",
    "chapter": 4,
    "name": "Chuỗi số dương chứa giai thừa, lũy thừa (D'Alembert & Cauchy)",
    "rule": "Có giai thừa \\(n!\\) hoặc tích liên tiếp \\(\\Rightarrow\\) dùng tiêu chuẩn D'Alembert \\(L = \\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}\\). Toàn bộ số hạng có dạng lũy thừa bậc \\(n\\) hoặc \\(n^2\\) \\(\\Rightarrow\\) dùng tiêu chuẩn Cauchy \\(L = \\lim_{n\\to\\infty}\\sqrt[n]{u_n}\\). Kết luận đồng nhất: \\(L < 1 \\Rightarrow\\) hội tụ, \\(L > 1 \\Rightarrow\\) phân kỳ."
  },
  {
    "id": "c4_alt",
    "chapter": 4,
    "name": "Chuỗi đan dấu & Hội tụ tuyệt đối / Bán hội tụ",
    "rule": "Thực hiện đúng quy trình 3 bước cố định: (1) Nếu \\(\\lim_{n\\to\\infty}|u_n| \\ne 0 \\Rightarrow\\) Phân kỳ theo điều kiện cần; (2) Xét chuỗi trị tuyệt đối \\(\\sum |u_n|\\): nếu hội tụ \\(\\Rightarrow\\) Hội tụ tuyệt đối; (3) Nếu \\(\\sum |u_n|\\) phân kỳ nhưng \\(|u_n|\\) giảm dần về \\(0\\) (Leibnitz) \\(\\Rightarrow\\) Bán hội tụ (hội tụ tương đối)."
  },
  {
    "id": "c4_power",
    "chapter": 4,
    "name": "Bán kính & Miền hội tụ của Chuỗi lũy thừa / Chuỗi hàm",
    "rule": "Đặt ẩn phụ \\(X = \\varphi(x)\\) để quy về chuỗi lũy thừa chuẩn \\(\\sum a_n X^n\\), tính bán kính \\(R = \\frac{1}{\\lim\\sqrt[n]{|a_n|}}\\) (hoặc \\(\\lim\\left|\\frac{a_n}{a_{n+1}}\\right|\\)) để tìm khoảng mở \\(|X| < R\\), rồi bắt buộc thay trực tiếp hai biên \\(X = \\pm R\\) để xét dấu ngoặc tròn/vuông."
  }
];

window.QUESTION_BANK = [
  {
    "id": "C1_01",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 1",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 0}\\left(\\frac{x-1}{x^2-1}\\right)^{x+1}\\)",
    "options": [
      "1.",
      "2.",
      "0.",
      "\\(\\frac{1}{4}\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0\\), biểu thức cơ số \\(\\frac{x-1}{x^2-1} \\to \\frac{-1}{-1} = 1\\) và số mũ \\(x+1 \\to 1\\) (không phải dạng vô định). Do đó giới hạn bằng \\(1^1 = 1\\)."
  },
  {
    "id": "C1_02",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 2",
    "question": "Tìm các giới hạn \\(L_1 = \\lim_{x\\to 0^+}\\frac{1}{1+e^{\\frac{1}{x}}}\\) và \\(L_2 = \\lim_{x\\to 0^-}\\frac{1}{1+e^{\\frac{1}{x}}}\\)",
    "options": [
      "\\(L_1 = \\frac{3}{2}\\) và \\(L_2 = \\frac{1}{3}\\).",
      "\\(L_1 = 0\\) và \\(L_2 = 1\\).",
      "\\(L_1 = \\frac{1}{2}\\) và \\(L_2 = 1\\).",
      "\\(L_1 = 1\\) và \\(L_2 = \\frac{1}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to 0^+ \\Rightarrow \\frac{1}{x} \\to +\\infty \\Rightarrow e^{\\frac{1}{x}} \\to +\\infty \\Rightarrow L_1 = 0\\).<br>Khi \\(x \\to 0^- \\Rightarrow \\frac{1}{x} \\to -\\infty \\Rightarrow e^{\\frac{1}{x}} \\to 0 \\Rightarrow L_2 = \\frac{1}{1+0} = 1\\)."
  },
  {
    "id": "C1_03",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 3",
    "question": "Tìm các giới hạn \\(L_1 = \\lim_{x\\to 0^+}\\left(\\frac{1}{1+2^{\\frac{1}{x}}} + \\frac{\\sin x}{x}\\right)\\) và \\(L_2 = \\lim_{x\\to 0^-}\\left(\\frac{1}{1+2^{\\frac{1}{x}}} + \\frac{\\sin x}{x}\\right)\\)",
    "options": [
      "\\(L_1 = -\\infty, L_2 = 2\\).",
      "\\(L_1 = 2, L_2 = +\\infty\\).",
      "\\(L_1 = 1, L_2 = 2\\).",
      "\\(L_1 = 2, L_2 = 1\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1\\).<br>• Khi \\(x \\to 0^+ \\Rightarrow 2^{\\frac{1}{x}} \\to +\\infty \\Rightarrow \\frac{1}{1+2^{1/x}} \\to 0 \\Rightarrow L_1 = 0 + 1 = 1\\).<br>• Khi \\(x \\to 0^- \\Rightarrow 2^{\\frac{1}{x}} \\to 0 \\Rightarrow \\frac{1}{1+2^{1/x}} \\to 1 \\Rightarrow L_2 = 1 + 1 = 2\\)."
  },
  {
    "id": "C1_04",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 4",
    "question": "Tìm các giới hạn \\(L_1 = \\lim_{x\\to +\\infty}\\left(\\frac{1+2^x}{2+3^x} + \\frac{\\sin x}{x}\\right)\\) và \\(L_2 = \\lim_{x\\to -\\infty}\\left(\\frac{1+2^x}{2+3^x} + \\frac{\\sin x}{x}\\right)\\)",
    "options": [
      "\\(L_1 = \\frac{1}{2}, L_2 = 0\\).",
      "\\(L_1 = \\frac{3}{2}, L_2 = \\frac{1}{3}\\).",
      "\\(L_1 = 0, L_2 = 1\\).",
      "\\(L_1 = 0, L_2 = \\frac{1}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x \\to \\pm\\infty\\), \\(\\frac{\\sin x}{x} \\to 0\\) (hàm bị chặn chia cho vô cùng lớn).<br>• Khi \\(x \\to +\\infty\\): \\(\\frac{1+2^x}{2+3^x} = \\frac{3^{-x}+(2/3)^x}{2\\cdot 3^{-x}+1} \\to 0 \\Rightarrow L_1 = 0\\).<br>• Khi \\(x \\to -\\infty\\): \\(2^x \\to 0, 3^x \\to 0 \\Rightarrow \\frac{1+2^x}{2+3^x} \\to \\frac{1}{2} \\Rightarrow L_2 = \\frac{1}{2}\\)."
  },
  {
    "id": "C1_05",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 5",
    "question": "Tìm các giới hạn \\(L_1 = \\lim_{x\\to +\\infty}\\left(\\frac{1+7^x}{2+5^x} + x\\sin\\frac{1}{x}\\right)\\) và \\(L_2 = \\lim_{x\\to -\\infty}\\left(\\frac{1+7^x}{2+5^x} + x\\sin\\frac{1}{x}\\right)\\)",
    "options": [
      "\\(L_1 = \\frac{1}{2}, L_2 = 0\\).",
      "\\(L_1 = +\\infty, L_2 = \\frac{3}{2}\\).",
      "\\(L_1 = \\frac{3}{2}, L_2 = +\\infty\\).",
      "\\(L_1 = 1, L_2 = \\frac{1}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to \\pm\\infty\\), đặt \\(t = \\frac{1}{x} \\to 0 \\Rightarrow x\\sin\\frac{1}{x} = \\frac{\\sin t}{t} \\to 1\\).<br>• Khi \\(x \\to +\\infty\\): \\(\\frac{1+7^x}{2+5^x} \\sim \\left(\\frac{7}{5}\\right)^x \\to +\\infty \\Rightarrow L_1 = +\\infty\\).<br>• Khi \\(x \\to -\\infty\\): \\(7^x \\to 0, 5^x \\to 0 \\Rightarrow \\frac{1+7^x}{2+5^x} \\to \\frac{1}{2} \\Rightarrow L_2 = \\frac{1}{2} + 1 = \\frac{3}{2}\\)."
  },
  {
    "id": "C1_06",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 6",
    "question": "Tìm các giới hạn \\(L_1 = \\lim_{x\\to 0^+}\\left(1 + e^{\\frac{1}{x}} + x\\arctan\\frac{1}{x}\\right)\\) và \\(L_2 = \\lim_{x\\to 0^-}\\left(1 + e^{\\frac{1}{x}} + x\\arctan\\frac{1}{x}\\right)\\)",
    "options": [
      "\\(L_1 = \\frac{1}{2}, L_2 = 0\\).",
      "\\(L_1 = +\\infty, L_2 = \\frac{3}{2}\\).",
      "\\(L_1 = 1, L_2 = +\\infty\\).",
      "\\(L_1 = +\\infty, L_2 = 1\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x \\to 0\\), do \\(\\left|\\arctan\\frac{1}{x}\\right| \\le \\frac{\\pi}{2}\\) nên \\(x\\arctan\\frac{1}{x} \\to 0\\).<br>• Khi \\(x \\to 0^+ \\Rightarrow e^{1/x} \\to +\\infty \\Rightarrow L_1 = +\\infty\\).<br>• Khi \\(x \\to 0^- \\Rightarrow e^{1/x} \\to 0 \\Rightarrow L_2 = 1 + 0 + 0 = 1\\)."
  },
  {
    "id": "C1_07",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 7",
    "question": "Tìm các giới hạn \\(L_1 = \\lim_{x\\to +\\infty}\\left(x - \\sqrt{x^2-2x}\\right)\\) và \\(L_2 = \\lim_{x\\to -\\infty}\\left(x - \\sqrt{x^2-2x}\\right)\\)",
    "options": [
      "\\(L_1 = \\frac{1}{2}, L_2 = 0\\).",
      "\\(L_1 = +\\infty, L_2 = \\frac{3}{2}\\).",
      "\\(L_1 = 1, L_2 = -\\infty\\).",
      "\\(L_1 = 1, L_2 = \\frac{1}{2}\\)."
    ],
    "correct": 2,
    "explanation": "• Khi \\(x \\to +\\infty\\): Nhân liên hợp \\(x - \\sqrt{x^2-2x} = \\frac{2x}{x + \\sqrt{x^2-2x}} = \\frac{2}{1 + \\sqrt{1-2/x}} \\to \\frac{2}{2} = 1 \\Rightarrow L_1 = 1\\).<br>• Khi \\(x \\to -\\infty\\): \\(x \\to -\\infty\\) và \\(-\\sqrt{x^2-2x} \\to -\\infty \\Rightarrow L_2 = -\\infty\\)."
  },
  {
    "id": "C1_08",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 8",
    "question": "Tìm giới hạn \\(\\lim_{x\\to +\\infty}\\left(\\sqrt[3]{1-x^3} + x\\right)\\)",
    "options": [
      "0.",
      "1.",
      "2.",
      "\\(+\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Nhân liên hợp bậc 3: \\(\\sqrt[3]{1-x^3} + x = \\frac{(1-x^3) + x^3}{\\sqrt[3]{(1-x^3)^2} - x\\sqrt[3]{1-x^3} + x^2} = \\frac{1}{\\text{Mẫu bậc } 2} \\to 0\\) khi \\(x \\to +\\infty\\)."
  },
  {
    "id": "C1_09",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 9",
    "question": "Tìm giới hạn \\(\\lim_{x\\to +\\infty}\\left(\\sqrt[3]{x^3+3x} - \\sqrt{x^2-2x}\\right)\\)",
    "options": [
      "1.",
      "2.",
      "3.",
      "0."
    ],
    "correct": 0,
    "explanation": "Tách thêm bớt \\(x\\): \\(\\lim_{x\\to +\\infty}\\left(\\sqrt[3]{x^3+3x} - x\\right) + \\lim_{x\\to +\\infty}\\left(x - \\sqrt{x^2-2x}\\right) = 0 + 1 = 1\\)."
  },
  {
    "id": "C1_10",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Câu 10",
    "question": "Tìm giới hạn \\(\\lim_{x\\to \\pm\\infty}\\left(\\frac{x^2-2x+1}{x^2+4x+5}\\right)^x\\)",
    "options": [
      "\\(e^3\\).",
      "\\(e^4\\).",
      "1.",
      "\\(e^{-6}\\)."
    ],
    "correct": 3,
    "explanation": "Dạng vô định \\(1^\\infty\\): Áp dụng công thức \\(\\lim u^v = \\exp\\left[\\lim v(u-1)\\right]\\).<br>Ta có \\(\\lim_{x\\to\\pm\\infty} x\\left(\\frac{x^2-2x+1}{x^2+4x+5} - 1\\right) = \\lim_{x\\to\\pm\\infty}\\frac{-6x^2-4x}{x^2+4x+5} = -6\\). Vậy giới hạn bằng \\(e^{-6}\\)."
  },
  {
    "id": "C1_11",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Câu 11",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 0}(1+\\sin x)^{\\frac{1}{x}}\\)",
    "options": [
      "\\(e^3\\).",
      "\\(e^4\\).",
      "\\(e\\).",
      "\\(\\sqrt[4]{e}\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(1^\\infty\\): \\(\\lim_{x\\to 0}(1+\\sin x)^{\\frac{1}{x}} = \\exp\\left(\\lim_{x\\to 0}\\frac{\\sin x}{x}\\right) = e^1 = e\\)."
  },
  {
    "id": "C1_12",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Câu 12",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 0}(\\cos x)^{\\cot^2 x}\\)",
    "options": [
      "\\(e^{-6}\\).",
      "\\(e^{-\\frac{1}{2}}\\).",
      "\\(e^{4}\\).",
      "\\(e^{\\frac{1}{4}}\\)."
    ],
    "correct": 1,
    "explanation": "Dạng \\(1^\\infty\\): Số mũ của \\(e\\) là \\(\\lim_{x\\to 0}\\cot^2 x(\\cos x - 1) = \\lim_{x\\to 0}\\frac{-x^2/2}{x^2} = -\\frac{1}{2}\\).<br>Vậy giới hạn bằng \\(e^{-1/2} = \\frac{1}{\\sqrt{e}}\\)."
  },
  {
    "id": "C1_13",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Câu 13",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 0}(\\cos 3x)^{\\frac{2}{x^2}}\\)",
    "options": [
      "\\(e^{-9}\\).",
      "\\(\\frac{1}{\\sqrt{e}}\\).",
      "\\(e^4\\).",
      "\\(\\sqrt[4]{e}\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(1^\\infty\\): Số mũ của \\(e\\) là \\(\\lim_{x\\to 0}\\frac{2(\\cos 3x - 1)}{x^2} = \\lim_{x\\to 0}\\frac{2\\cdot\\left(-\\frac{(3x)^2}{2}\\right)}{x^2} = -9\\). Vậy giới hạn bằng \\(e^{-9}\\)."
  },
  {
    "id": "C1_14",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Câu 14",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 0}(\\cos x + \\sin x)^{\\cot x}\\)",
    "options": [
      "\\(e^{-9}\\).",
      "\\(\\frac{1}{\\sqrt{e}}\\).",
      "\\(e\\).",
      "\\(\\sqrt[4]{e}\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(1^\\infty\\): Số mũ của \\(e\\) là \\(\\lim_{x\\to 0}\\frac{\\cos x - 1 + \\sin x}{\\tan x} = \\lim_{x\\to 0}\\frac{-x^2/2 + x}{x} = 1\\). Vậy giới hạn bằng \\(e^1 = e\\)."
  },
  {
    "id": "C1_15",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 15",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 1}\\frac{\\sqrt[3]{x^2} - 2\\sqrt[3]{x} + 1}{(x-1)^2}\\)",
    "options": [
      "1.",
      "\\(\\frac{1}{9}\\).",
      "3.",
      "\\(\\frac{3}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(t = \\sqrt[3]{x} \\Rightarrow x = t^3\\). Khi \\(x \\to 1 \\Rightarrow t \\to 1\\):<br>\\(\\lim_{t\\to 1}\\frac{(t-1)^2}{(t^3-1)^2} = \\lim_{t\\to 1}\\frac{1}{(t^2+t+1)^2} = \\frac{1}{3^2} = \\frac{1}{9}\\)."
  },
  {
    "id": "C1_16",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 16",
    "question": "Tìm giới hạn \\(\\lim_{x\\to -\\infty}\\frac{\\ln(m+e^x)}{x}, m > 0\\)",
    "options": [
      "\\(m\\).",
      "\\(2m\\).",
      "\\(-m\\).",
      "\\(0\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x \\to -\\infty \\Rightarrow e^x \\to 0 \\Rightarrow \\ln(m+e^x) \\to \\ln m\\) (hằng số), trong khi mẫu \\(x \\to -\\infty\\). Do đó giới hạn bằng \\(0\\)."
  },
  {
    "id": "C1_17",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 17",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 0}\\frac{\\ln(1+\\tan^4 x)}{x^2\\sin^2 x}\\)",
    "options": [
      "1.",
      "2.",
      "3.",
      "\\(+\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0\\): \\(\\ln(1+\\tan^4 x) \\sim \\tan^4 x \\sim x^4\\) và mẫu \\(x^2\\sin^2 x \\sim x^4\\). Vậy giới hạn bằng \\(\\frac{x^4}{x^4} = 1\\)."
  },
  {
    "id": "C1_18",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 18",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 0}\\frac{5^x - 4^x}{x^2+x}\\)",
    "options": [
      "\\(\\ln\\frac{5}{4}\\).",
      "\\(\\ln\\frac{4}{5}\\).",
      "\\(\\ln 5\\).",
      "\\(\\frac{3}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0\\): \\(5^x - 4^x = (5^x-1) - (4^x-1) \\sim x\\ln 5 - x\\ln 4 = x\\ln\\frac{5}{4}\\), mẫu \\(x^2+x \\sim x\\). Vậy giới hạn bằng \\(\\ln\\frac{5}{4}\\)."
  },
  {
    "id": "C1_19",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 19",
    "question": "Tìm giới hạn \\(\\lim_{x\\to +\\infty} x^2\\left(e^{\\frac{1}{x}} - e^{\\frac{1}{x-1}}\\right)\\)",
    "options": [
      "\\(1\\).",
      "\\(-1\\).",
      "\\(2\\).",
      "\\(0\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(e^{\\frac{1}{x}} - e^{\\frac{1}{x-1}} = e^{\\frac{1}{x-1}}\\left(e^{\\frac{1}{x} - \\frac{1}{x-1}} - 1\\right) \\sim 1 \\cdot \\left(\\frac{-1}{x(x-1)}\\right) \\sim -\\frac{1}{x^2}\\).<br>Nhân với \\(x^2\\) ta được giới hạn bằng \\(-1\\)."
  },
  {
    "id": "C1_20",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 20",
    "question": "Tìm giới hạn \\(\\lim_{x\\to +\\infty}\\left(\\frac{x}{1+e^{\\frac{1}{x}}} - \\frac{x}{2}\\right)\\)",
    "options": [
      "1.",
      "2.",
      "\\(-\\frac{1}{4}\\).",
      "\\(\\frac{1}{4}\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(t = \\frac{1}{x} \\to 0^+\\). Biểu thức trở thành \\(\\lim_{t\\to 0^+}\\frac{1-e^t}{2t(1+e^t)} = \\lim_{t\\to 0^+}\\frac{-t}{2t\\cdot 2} = -\\frac{1}{4}\\)."
  },
  {
    "id": "C1_21",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 21",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 0}\\frac{\\sqrt{1+x} - \\sqrt{1-x}}{\\sqrt[3]{1+x} - \\sqrt[3]{1-x}}\\)",
    "options": [
      "\\(1\\).",
      "\\(\\frac{2}{3}\\).",
      "\\(2\\).",
      "\\(\\frac{3}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x \\to 0\\), dùng VCB tương đương \\(\\sqrt[n]{1+u} - 1 \\sim \\frac{u}{n}\\):<br>• Tử \\(= (\\sqrt{1+x}-1) - (\\sqrt{1-x}-1) \\sim \\frac{x}{2} - \\left(-\\frac{x}{2}\\right) = x\\).<br>• Mẫu \\(= (\\sqrt[3]{1+x}-1) - (\\sqrt[3]{1-x}-1) \\sim \\frac{x}{3} - \\left(-\\frac{x}{3}\\right) = \\frac{2}{3}x\\).<br>Vậy giới hạn bằng \\(\\frac{1}{2/3} = \\frac{3}{2}\\)."
  },
  {
    "id": "C1_22",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 22",
    "question": "Tìm giới hạn \\(\\lim_{x\\to +\\infty}\\frac{\\ln(m+e^x)}{x}, m > 0\\)",
    "options": [
      "\\(m\\).",
      "1.",
      "\\(-m\\).",
      "0."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to +\\infty\\): \\(\\ln(m+e^x) = \\ln\\left[e^x(1+me^{-x})\\right] = x + \\ln(1+me^{-x}) \\sim x\\). Chia cho \\(x\\) được giới hạn bằng \\(1\\)."
  },
  {
    "id": "C1_23",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 23",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 1}\\frac{(1-\\sqrt{x})(1-\\sqrt[3]{x})\\cdots(1-\\sqrt[n]{x})}{(x-1)^{n-1}}, n \\ge 2\\)",
    "options": [
      "\\(\\frac{(-1)^{n-1}}{n!}\\).",
      "\\(\\frac{(-1)^n}{n!}\\).",
      "\\(\\frac{(-1)^{n+1}}{(n+1)!}\\).",
      "\\(\\frac{1}{n!}\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(t = x - 1 \\to 0\\). Ta có \\(1 - \\sqrt[k]{1+t} \\sim -\\frac{t}{k} = \\frac{-(x-1)}{k}\\) với mọi \\(k = 2, 3, \\dots, n\\).<br>Trên tử có \\(n-1\\) thừa số nên tích tương đương với \\(\\frac{(-1)^{n-1}(x-1)^{n-1}}{2\\cdot 3\\cdots n} = \\frac{(-1)^{n-1}(x-1)^{n-1}}{n!}\\). Chia cho \\((x-1)^{n-1}\\) được \\(\\frac{(-1)^{n-1}}{n!}\\)."
  },
  {
    "id": "C1_24",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 24",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 1}\\frac{x^{mx} - 1}{x\\ln x}\\)",
    "options": [
      "\\(2m\\).",
      "\\(m\\).",
      "\\(-m\\).",
      "\\(m+1\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to 1\\): \\(x^{mx} - 1 = e^{mx\\ln x} - 1 \\sim mx\\ln x\\). Chia cho \\(x\\ln x\\) ta được giới hạn bằng \\(m\\)."
  },
  {
    "id": "C1_25",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 25",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 0}\\frac{x - \\sin 5x + \\sin^2 x}{4x + \\arcsin^2 x + x^2}\\)",
    "options": [
      "\\(1\\).",
      "\\(2\\).",
      "\\(-1\\).",
      "\\(0\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x \\to 0\\), ngắt bỏ VCB bậc cao (\\(x^2\\)):<br>• Tử \\(\\sim x - 5x = -4x\\).<br>• Mẫu \\(\\sim 4x\\).<br>Vậy giới hạn bằng \\(\\frac{-4x}{4x} = -1\\)."
  },
  {
    "id": "C1_26",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 26",
    "question": "Cho \\(f(x) = 1 - \\cos x + \\ln(1+\\arctan^2 x) + \\arcsin^2 x\\). Khi \\(x \\to 0\\) thì",
    "options": [
      "\\(f(x) \\sim x\\).",
      "\\(f(x) \\sim \\frac{3x^2}{2}\\).",
      "\\(f(x) \\sim \\frac{5x^2}{2}\\).",
      "\\(f(x) \\sim -\\frac{x^2}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x \\to 0\\): \\(1-\\cos x \\sim \\frac{x^2}{2}\\); \\(\\ln(1+\\arctan^2 x) \\sim \\arctan^2 x \\sim x^2\\); \\(\\arcsin^2 x \\sim x^2\\).<br>Cộng lại: \\(f(x) \\sim \\frac{x^2}{2} + x^2 + x^2 = \\frac{5x^2}{2}\\)."
  },
  {
    "id": "C1_27",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 27",
    "question": "Cho \\(f(x) = \\ln(1+\\tan 3x) + (\\sqrt{1+2\\sin x} - 1)(\\arcsin 2x + x^2)\\). Khi \\(x \\to 0\\) thì",
    "options": [
      "\\(f(x) \\sim 3x\\).",
      "\\(f(x) \\sim \\frac{3x^2}{2}\\).",
      "\\(f(x) \\sim \\frac{5x^2}{2}\\).",
      "\\(f(x) \\sim -\\frac{x^2}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0\\): \\(\\ln(1+\\tan 3x) \\sim 3x\\) (bậc 1), còn \\((\\sqrt{1+2\\sin x}-1)(\\arcsin 2x+x^2) \\sim x\\cdot 2x = 2x^2\\) (bậc 2, bỏ qua so với bậc 1). Vậy \\(f(x) \\sim 3x\\)."
  },
  {
    "id": "C1_28",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Câu 28",
    "question": "Cho hàm số \\(y = f(x)\\) xác định bởi phương trình tham số \\(\\begin{cases} x = \\arctan t \\\\ y = \\frac{t^2}{2} \\end{cases}\\). Khi \\(x \\to 0\\) thì",
    "options": [
      "\\(f(x) \\sim -\\frac{x^2}{2}\\).",
      "\\(f(x) \\sim \\frac{x^2}{2}\\).",
      "\\(f(x) \\sim \\frac{3x^2}{2}\\).",
      "\\(f(x) \\sim \\frac{5x^2}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to 0 \\Rightarrow t = \\tan x \\sim x\\). Thay vào \\(y = \\frac{t^2}{2} \\sim \\frac{x^2}{2}\\)."
  },
  {
    "id": "C1_29",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 29",
    "question": "Cho \\(f(x) = 1 - \\cos 2x + \\ln(1+\\tan^2 2x) + 2\\arcsin x\\). Khi \\(x \\to 0\\) thì",
    "options": [
      "\\(f(x) \\sim 2x\\).",
      "\\(f(x) \\sim \\frac{3x^2}{2}\\).",
      "\\(f(x) \\sim \\frac{5x^2}{2}\\).",
      "\\(f(x) \\sim -\\frac{x^2}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0\\): \\(1-\\cos 2x \\sim 2x^2\\); \\(\\ln(1+\\tan^2 2x) \\sim 4x^2\\); còn \\(2\\arcsin x \\sim 2x\\) (bậc 1 thấp nhất). Giữ lại VCB bậc thấp nhất ta được \\(f(x) \\sim 2x\\)."
  },
  {
    "id": "C1_30",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Câu 30",
    "question": "Cho \\(f(x) = \\ln(1+x^2) + (\\sqrt{1+2x}-1)(\\arcsin 2x + x^2)\\). Khi \\(x \\to 0\\) thì",
    "options": [
      "\\(f(x) \\sim 3x^2\\).",
      "\\(f(x) \\sim \\frac{3x^2}{2}\\).",
      "\\(f(x) \\sim \\frac{5x^2}{2}\\).",
      "\\(f(x) \\sim -\\frac{x^2}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0\\): \\(\\ln(1+x^2) \\sim x^2\\) và \\((\\sqrt{1+2x}-1)(\\arcsin 2x+x^2) \\sim x \\cdot 2x = 2x^2\\). Cộng lại: \\(f(x) \\sim x^2 + 2x^2 = 3x^2\\)."
  },
  {
    "id": "C1_31",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Câu 31",
    "question": "Xác định \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\sin x}{x}, & \\text{nếu } x \\ne 0 \\\\ m, & \\text{nếu } x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 1\\).",
      "\\(m = 2\\).",
      "\\(m = 3\\).",
      "\\(m = 0\\)."
    ],
    "correct": 0,
    "explanation": "Hàm số liên tục tại \\(x = 0 \\Leftrightarrow m = f(0) = \\lim_{x\\to 0}\\frac{\\sin x}{x} = 1\\)."
  },
  {
    "id": "C1_32",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Câu 32",
    "question": "Xác định \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\cos x}{x}, & \\text{nếu } x \\ne 0 \\\\ 1+2m, & \\text{nếu } x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 1\\).",
      "\\(m = 2\\).",
      "\\(m = 3\\).",
      "Không tồn tại \\(m\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x \\to 0\\), \\(\\cos x \\to 1\\) và \\(x \\to 0\\) nên \\(\\lim_{x\\to 0}\\frac{\\cos x}{x} = \\infty\\) (không tồn tại giới hạn hữu hạn). Vậy không tồn tại \\(m\\)."
  },
  {
    "id": "C1_33",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Câu 33",
    "question": "Xác định \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\arctan\\frac{1}{(x-1)^2}, & \\text{nếu } x < 1 \\\\ \\frac{x^2+3x+m}{x^2+1}, & \\text{nếu } x \\ge 1 \\end{cases}\\) liên tục tại \\(x = 1\\).",
    "options": [
      "\\(m = 1\\).",
      "\\(m = 2\\).",
      "\\(m = \\pi - 4\\).",
      "\\(m = -\\pi - 4\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(\\lim_{x\\to 1^-} f(x) = \\lim_{x\\to 1^-}\\arctan\\frac{1}{(x-1)^2} = \\arctan(+\\infty) = \\frac{\\pi}{2}\\).<br>Mặt khác \\(f(1) = \\frac{1+3+m}{1+1} = \\frac{4+m}{2}\\).<br>Để hàm liên tục tại \\(x = 1\\): \\(\\frac{4+m}{2} = \\frac{\\pi}{2} \\Leftrightarrow m = \\pi - 4\\)."
  },
  {
    "id": "C1_34",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Câu 34",
    "question": "Xác định \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{x\\sin x + 2\\tan^2 x}{x^2}, & \\text{nếu } x < 0 \\\\ \\cos^2 x + 2m, & \\text{nếu } x \\ge 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 0\\).",
      "\\(m = 1\\).",
      "\\(m = 2\\).",
      "\\(m = 3\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(\\lim_{x\\to 0^-} f(x) = \\lim_{x\\to 0^-}\\frac{x^2 + 2x^2}{x^2} = 3\\).<br>Mặt khác \\(f(0) = \\cos^2 0 + 2m = 1 + 2m\\).<br>Để hàm số liên tục: \\(1 + 2m = 3 \\Leftrightarrow m = 1\\)."
  },
  {
    "id": "C1_35",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Câu 35",
    "question": "Xác định \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{x\\arcsin x}{\\ln(1+x^2)}, & \\text{nếu } x \\in (-1;1)\\setminus\\{0\\} \\\\ 1+3m, & \\text{nếu } x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 0\\).",
      "\\(m = 1\\).",
      "\\(m = 2\\).",
      "\\(m = 3\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0\\): \\(\\frac{x\\arcsin x}{\\ln(1+x^2)} \\sim \\frac{x\\cdot x}{x^2} = 1\\).<br>Để hàm số liên tục tại \\(x = 0\\): \\(1 + 3m = 1 \\Leftrightarrow m = 0\\)."
  },
  {
    "id": "C1_36",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Câu 36",
    "question": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\arctan\\frac{1}{x-2}, & \\text{nếu } x \\ne 2 \\\\ 1+2m, & \\text{nếu } x = 2 \\end{cases}\\) liên tục tại \\(x = 2\\).",
    "options": [
      "\\(m = 1\\).",
      "\\(m = 2\\).",
      "\\(m = 3\\).",
      "Không tồn tại \\(m\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(\\lim_{x\\to 2^+}\\arctan\\frac{1}{x-2} = \\frac{\\pi}{2}\\) nhưng \\(\\lim_{x\\to 2^-}\\arctan\\frac{1}{x-2} = -\\frac{\\pi}{2}\\). Vì giới hạn trái khác giới hạn phải nên không tồn tại \\(\\lim_{x\\to 2} f(x) \\Rightarrow\\) Không tồn tại \\(m\\)."
  },
  {
    "id": "C1_37",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Câu 37",
    "question": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\ln(1+\\tan^4 x)}{x\\sin x}, & \\text{nếu } x \\in (-1;1)\\setminus\\{0\\} \\\\ m, & \\text{nếu } x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 1\\).",
      "\\(m = 2\\).",
      "\\(m = 0\\).",
      "Không tồn tại \\(m\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x \\to 0\\): \\(\\frac{\\ln(1+\\tan^4 x)}{x\\sin x} \\sim \\frac{x^4}{x^2} = x^2 \\to 0\\). Do đó \\(m = 0\\)."
  },
  {
    "id": "C1_38",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Câu 38",
    "question": "Tìm \\(m\\) để \\(f(x) = \\begin{cases} \\frac{\\sqrt{2x+1} - \\cos x}{x}, & \\text{nếu } x \\in \\left(-\\frac{1}{2};+\\infty\\right)\\setminus\\{0\\} \\\\ m, & \\text{nếu } x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 0\\).",
      "\\(m = 1\\).",
      "\\(m = 2\\).",
      "Không tồn tại \\(m\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to 0\\): \\(\\frac{(\\sqrt{2x+1}-1) + (1-\\cos x)}{x} = \\frac{\\frac{2x}{2} + \\frac{x^2}{2} + o(x^2)}{x} \\to 1\\). Suy ra \\(m = 1\\)."
  },
  {
    "id": "C1_TL01",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.1",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\left(\\sqrt{x^2+2x+5} - x\\right)\\).",
    "options": [
      "\\(0\\).",
      "\\(1\\).",
      "\\(2\\).",
      "\\(+\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Nhân liên hợp: \\(\\sqrt{x^2+2x+5} - x = \\frac{2x+5}{\\sqrt{x^2+2x+5}+x} = \\frac{2+\\frac{5}{x}}{\\sqrt{1+\\frac{2}{x}+\\frac{5}{x^2}}+1}\\).<br>Khi \\(x\\to +\\infty\\), giới hạn bằng \\(\\frac{2}{1+1} = 1\\)."
  },
  {
    "id": "C1_TL02",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.2",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to -\\infty}\\left(\\sqrt{x^2-5x-1} - \\sqrt{x^2+3x+3}\\right)\\).",
    "options": [
      "\\(-4\\).",
      "\\(4\\).",
      "\\(1\\).",
      "\\(0\\)."
    ],
    "correct": 1,
    "explanation": "Nhân liên hợp: \\(\\frac{(x^2-5x-1)-(x^2+3x+3)}{\\sqrt{x^2-5x-1}+\\sqrt{x^2+3x+3}} = \\frac{-8x-4}{|x|\\sqrt{1-\\frac{5}{x}-\\frac{1}{x^2}}+|x|\\sqrt{1+\\frac{3}{x}+\\frac{3}{x^2}}}\\).<br>Vì \\(x\\to -\\infty\\) nên \\(|x| = -x\\), suy ra \\(I = \\frac{-8}{-1-1} = 4\\)."
  },
  {
    "id": "C1_TL03",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.3",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\sqrt{\\cos x} - \\sqrt[3]{\\cos x}}{\\sin^2 x}\\).",
    "options": [
      "\\(-\\frac{1}{12}\\).",
      "\\(\\frac{1}{12}\\).",
      "\\(-\\frac{1}{6}\\).",
      "\\(\\frac{1}{6}\\)."
    ],
    "correct": 0,
    "explanation": "Thêm bớt \\(1\\): \\(\\frac{(\\sqrt{\\cos x}-1) - (\\sqrt[3]{\\cos x}-1)}{\\sin^2 x}\\).<br>Khi \\(x\\to 0\\): \\(\\cos x - 1 \\sim -\\frac{x^2}{2}\\), nên \\(\\sqrt{\\cos x}-1 \\sim \\frac{1}{2}(\\cos x - 1) \\sim -\\frac{x^2}{4}\\) và \\(\\sqrt[3]{\\cos x}-1 \\sim \\frac{1}{3}(\\cos x - 1) \\sim -\\frac{x^2}{6}\\).<br>Mẫu \\(\\sin^2 x \\sim x^2 \\Rightarrow I = -\\frac{1}{4} - \\left(-\\frac{1}{6}\\right) = -\\frac{1}{12}\\)."
  },
  {
    "id": "C1_TL04",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.4",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 1}\\left(\\frac{3}{1-\\sqrt{x}} - \\frac{2}{1-\\sqrt[3]{x}}\\right)\\).",
    "options": [
      "\\(1\\).",
      "\\(\\frac{1}{6}\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(-\\frac{1}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(t = \\sqrt[6]{x} \\to 1\\). Ta có \\(\\frac{3}{1-t^3} - \\frac{2}{1-t^2} = \\frac{3(1+t)-2(1+t+t^2)}{(1-t)(1+t)(1+t+t^2)} = \\frac{1+t-2t^2}{(1-t)(1+t)(1+t+t^2)} = \\frac{(1-t)(1+2t)}{(1-t)(1+t)(1+t+t^2)}\\).<br>Thay \\(t = 1\\) vào \\(\\frac{1+2t}{(1+t)(1+t+t^2)}\\) được \\(\\frac{3}{2\\cdot 3} = \\frac{1}{2}\\)."
  },
  {
    "id": "C1_TL05",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.5",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{1}{x}\\left(\\frac{1}{x-1} + \\frac{1}{x+1}\\right)\\).",
    "options": [
      "\\(0\\).",
      "\\(2\\).",
      "\\(-1\\).",
      "\\(-2\\)."
    ],
    "correct": 3,
    "explanation": "Quy đồng trong ngoặc: \\(\\frac{1}{x-1} + \\frac{1}{x+1} = \\frac{2x}{x^2-1}\\).<br>Khi đó \\(I = \\lim_{x\\to 0}\\frac{1}{x}\\cdot\\frac{2x}{x^2-1} = \\lim_{x\\to 0}\\frac{2}{x^2-1} = -2\\)."
  },
  {
    "id": "C1_TL06",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.6",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\frac{\\sqrt{x+\\sqrt{x}}}{\\sqrt{x+1}}\\).",
    "options": [
      "\\(1\\).",
      "\\(0\\).",
      "\\(2\\).",
      "\\(+\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Chia cả tử và mẫu cho \\(\\sqrt{x}\\): \\(\\frac{\\sqrt{1+\\frac{1}{\\sqrt{x}}}}{\\sqrt{1+\\frac{1}{x}}} \\to \\frac{1}{1} = 1\\) khi \\(x\\to +\\infty\\)."
  },
  {
    "id": "C1_TL07",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.7",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to\\infty} x^2\\left(1-\\cos\\frac{1}{x}\\right)\\).",
    "options": [
      "\\(1\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(2\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(t = \\frac{1}{x}\\). Khi \\(x\\to\\infty\\) thì \\(t\\to 0\\), do đó \\(I = \\lim_{t\\to 0}\\frac{1-\\cos t}{t^2} = \\lim_{t\\to 0}\\frac{t^2/2}{t^2} = \\frac{1}{2}\\)."
  },
  {
    "id": "C1_TL08",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.8",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\sqrt{1+2x^2}-\\cos x}{x^2}\\).",
    "options": [
      "\\(1\\).",
      "\\(\\frac{3}{2}\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(2\\)."
    ],
    "correct": 1,
    "explanation": "Tách biểu thức: \\(\\frac{(\\sqrt{1+2x^2}-1) + (1-\\cos x)}{x^2}\\).<br>Khi \\(x\\to 0\\): \\(\\sqrt{1+2x^2}-1 \\sim x^2\\) và \\(1-\\cos x \\sim \\frac{x^2}{2} \\Rightarrow I = 1 + \\frac{1}{2} = \\frac{3}{2}\\)."
  },
  {
    "id": "C1_TL09",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.9",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\sqrt{5}-\\sqrt{4+\\cos x}}{x^2}\\).",
    "options": [
      "\\(\\frac{\\sqrt{5}}{10}\\).",
      "\\(\\frac{1}{2\\sqrt{5}}\\).",
      "\\(\\frac{\\sqrt{5}}{5}\\).",
      "\\(\\frac{\\sqrt{5}}{20}\\)."
    ],
    "correct": 3,
    "explanation": "Nhân liên hợp tử số: \\(\\frac{5-(4+\\cos x)}{x^2(\\sqrt{5}+\\sqrt{4+\\cos x})} = \\frac{1-\\cos x}{x^2(\\sqrt{5}+\\sqrt{4+\\cos x})}\\).<br>Vì \\(\\frac{1-\\cos x}{x^2} \\to \\frac{1}{2}\\) và mẫu \\(\\sqrt{5}+\\sqrt{5}=2\\sqrt{5} \\Rightarrow I = \\frac{1}{4\\sqrt{5}} = \\frac{\\sqrt{5}}{20}\\)."
  },
  {
    "id": "C1_TL10",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.10",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 2}\\frac{2^x - x^2}{x-2}\\).",
    "options": [
      "\\(4(\\ln 2 - 1)\\).",
      "\\(4\\ln 2\\).",
      "\\(4(\\ln 2 + 1)\\).",
      "\\(\\ln 2 - 1\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(t = x - 2 \\to 0\\), biểu thức trở thành \\(I = \\lim_{t\\to 0}\\frac{4(2^t - 1) - (t^2 + 4t)}{t} = \\lim_{t\\to 0}\\left(4\\cdot\\frac{2^t-1}{t} - t - 4\\right)\\). Thay VCB chuẩn \\(2^t - 1 \\sim t\\ln 2\\) ta được \\(I = 4\\ln 2 - 4 = 4(\\ln 2 - 1)\\)."
  },
  {
    "id": "C1_TL11",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.11",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{e^{x^3}-1+x^2}{x\\tan x}\\).",
    "options": [
      "\\(0\\).",
      "\\(2\\).",
      "\\(1\\).",
      "\\(-1\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to 0\\): \\(e^{x^3}-1 \\sim x^3\\) (vô cùng bé bậc 3, cao hơn \\(x^2\\)), nên tử số tương đương với \\(x^2\\).<br>Mẫu số \\(x\\tan x \\sim x^2 \\Rightarrow I = \\lim_{x\\to 0}\\frac{x^2}{x^2} = 1\\)."
  },
  {
    "id": "C1_TL12",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.12",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{e^x-\\cos x}{\\sqrt{1+2x}-1}\\).",
    "options": [
      "\\(0\\).",
      "\\(1\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(2\\)."
    ],
    "correct": 1,
    "explanation": "Tử số: \\(e^x - \\cos x = (e^x - 1) + (1 - \\cos x) \\sim x + \\frac{x^2}{2} \\sim x\\).<br>Mẫu số: \\(\\sqrt{1+2x}-1 \\sim \\frac{1}{2}(2x) = x \\Rightarrow I = \\lim_{x\\to 0}\\frac{x}{x} = 1\\)."
  },
  {
    "id": "C1_TL13",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.13",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{1-\\cos x}{\\sqrt[4]{1+4x^2}-1}\\).",
    "options": [
      "\\(1\\).",
      "\\(2\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x\\to 0\\): tử số \\(1-\\cos x \\sim \\frac{x^2}{2}\\), mẫu số \\(\\sqrt[4]{1+4x^2}-1 \\sim \\frac{1}{4}(4x^2) = x^2\\).<br>Vậy \\(I = \\lim_{x\\to 0}\\frac{x^2/2}{x^2} = \\frac{1}{2}\\)."
  },
  {
    "id": "C1_TL14",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.14",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{1-\\cos 5x}{\\ln(1+x\\sin x)}\\).",
    "options": [
      "\\(\\frac{25}{2}\\).",
      "\\(\\frac{5}{2}\\).",
      "\\(25\\).",
      "\\(\\frac{5}{4}\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to 0\\): tử số \\(1-\\cos 5x \\sim \\frac{(5x)^2}{2} = \\frac{25}{2}x^2\\).<br>Mẫu số \\(\\ln(1+x\\sin x) \\sim x\\sin x \\sim x^2 \\Rightarrow I = \\frac{25}{2}\\)."
  },
  {
    "id": "C1_TL15",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.15",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{1-\\sqrt{\\cos x}\\cdot\\sqrt{\\cos 2x}}{\\sin^2 x}\\).",
    "options": [
      "\\(\\frac{3}{4}\\).",
      "\\(\\frac{5}{4}\\).",
      "\\(\\frac{5}{2}\\).",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Thêm bớt \\(\\sqrt{\\cos x}\\): \\(1-\\sqrt{\\cos x}\\sqrt{\\cos 2x} = (1-\\sqrt{\\cos x}) + \\sqrt{\\cos x}(1-\\sqrt{\\cos 2x})\\).<br>Khi \\(x\\to 0\\): \\(1-\\sqrt{\\cos x} \\sim \\frac{1-\\cos x}{2} \\sim \\frac{x^2}{4}\\) và \\(1-\\sqrt{\\cos 2x} \\sim \\frac{1-\\cos 2x}{2} \\sim \\frac{(2x)^2}{4} = x^2\\).<br>Mẫu \\(\\sin^2 x \\sim x^2 \\Rightarrow I = \\frac{1}{4} + 1 = \\frac{5}{4}\\)."
  },
  {
    "id": "C1_TL16",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.16",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 1}(1-x)\\tan\\frac{\\pi x}{2}\\).",
    "options": [
      "\\(\\frac{\\pi}{2}\\).",
      "\\(-\\frac{2}{\\pi}\\).",
      "\\(\\frac{2}{\\pi}\\).",
      "\\(0\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(t = 1-x \\to 0 \\Rightarrow x = 1-t\\). Khi đó \\(\\tan\\frac{\\pi x}{2} = \\tan\\left(\\frac{\\pi}{2}-\\frac{\\pi t}{2}\\right) = \\cot\\frac{\\pi t}{2}\\).<br>Vậy \\(I = \\lim_{t\\to 0}\\frac{t}{\\tan\\frac{\\pi t}{2}} = \\lim_{t\\to 0}\\frac{t}{\\frac{\\pi t}{2}} = \\frac{2}{\\pi}\\)."
  },
  {
    "id": "C1_TL17",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.17",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to\\infty}\\left(\\frac{3x+1}{3x+2}\\right)^{4x}\\).",
    "options": [
      "\\(e^{-\\frac{4}{3}}\\).",
      "\\(e^{\\frac{4}{3}}\\).",
      "\\(e^{-4}\\).",
      "\\(1\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(1^\\infty\\): \\(\\left(\\frac{3x+1}{3x+2}\\right)^{4x} = \\left(1 - \\frac{1}{3x+2}\\right)^{4x} = \\left[\\left(1 - \\frac{1}{3x+2}\\right)^{-(3x+2)}\\right]^{\\frac{-4x}{3x+2}}\\).<br>Khi \\(x\\to\\infty\\), \\(\\frac{-4x}{3x+2} \\to -\\frac{4}{3} \\Rightarrow I = e^{-4/3}\\)."
  },
  {
    "id": "C1_TL18",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.18",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to\\infty}\\left(\\frac{3x^2+1}{3x^2+5}\\right)^{2x^2+x}\\).",
    "options": [
      "\\(e^{\\frac{8}{3}}\\).",
      "\\(e^{-\\frac{4}{3}}\\).",
      "\\(e^{-\\frac{8}{3}}\\).",
      "\\(e^{-8}\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(1^\\infty\\): \\(u(x)-1 = \\frac{3x^2+1}{3x^2+5} - 1 = \\frac{-4}{3x^2+5}\\).<br>Số mũ của \\(e\\) là \\(\\lim_{x\\to\\infty}(2x^2+x)\\cdot\\frac{-4}{3x^2+5} = -\\frac{8}{3} \\Rightarrow I = e^{-8/3}\\)."
  },
  {
    "id": "C1_TL19",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.19",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to\\infty}\\left(\\frac{2x^2+1}{2x^2-5}\\right)^{x^2}\\).",
    "options": [
      "\\(e^2\\).",
      "\\(e^3\\).",
      "\\(e^{-3}\\).",
      "\\(e^6\\)."
    ],
    "correct": 1,
    "explanation": "Dạng \\(1^\\infty\\): \\(u(x)-1 = \\frac{6}{2x^2-5}\\).<br>Số mũ của \\(e\\) là \\(\\lim_{x\\to\\infty} x^2\\cdot\\frac{6}{2x^2-5} = 3 \\Rightarrow I = e^3\\)."
  },
  {
    "id": "C1_TL20",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.20",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to\\infty}\\left(\\frac{x+2}{x+1}\\right)^{3x}\\).",
    "options": [
      "\\(e\\).",
      "\\(e^2\\).",
      "\\(e^{-3}\\).",
      "\\(e^3\\)."
    ],
    "correct": 3,
    "explanation": "Dạng \\(1^\\infty\\): \\(\\left(\\frac{x+2}{x+1}\\right)^{3x} = \\left(1 + \\frac{1}{x+1}\\right)^{3x} \\to e^{\\lim_{x\\to\\infty}\\frac{3x}{x+1}} = e^3\\)."
  },
  {
    "id": "C1_TL21",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.21",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 1}(1+\\sin\\pi x)^{\\cot\\pi x}\\).",
    "options": [
      "\\(e^{-1}\\).",
      "\\(e\\).",
      "\\(e^{\\pi}\\).",
      "\\(1\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to 1\\), \\(\\sin\\pi x \\to 0\\) nên giới hạn có dạng \\(1^\\infty\\).<br>Số mũ của \\(e\\) là \\(\\lim_{x\\to 1}\\sin\\pi x\\cdot\\cot\\pi x = \\lim_{x\\to 1}\\cos\\pi x = \\cos\\pi = -1 \\Rightarrow I = e^{-1} = \\frac{1}{e}\\)."
  },
  {
    "id": "C1_TL22",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.22",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}(1-2x^2)^{\\cot^2 x}\\).",
    "options": [
      "\\(\\frac{1}{e}\\).",
      "\\(e^2\\).",
      "\\(e^{-2}\\).",
      "\\(1\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(1^\\infty\\): Số mũ của \\(e\\) là \\(\\lim_{x\\to 0}\\frac{-2x^2}{\\tan^2 x} = -2\\).<br>Vậy \\(I = e^{-2}\\)."
  },
  {
    "id": "C1_TL23",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 1.23",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0^+}\\sqrt[x]{\\cos\\sqrt{x}}\\).",
    "options": [
      "\\(\\frac{1}{e}\\).",
      "\\(\\frac{1}{\\sqrt{e}}\\).",
      "\\(\\sqrt{e}\\).",
      "\\(1\\)."
    ],
    "correct": 1,
    "explanation": "Viết lại \\(I = \\lim_{x\\to 0^+}(\\cos\\sqrt{x})^{1/x}\\) (dạng \\(1^\\infty\\)).<br>Số mũ của \\(e\\) là \\(\\lim_{x\\to 0^+}\\frac{\\cos\\sqrt{x}-1}{x} = \\lim_{x\\to 0^+}\\frac{-(\\sqrt{x})^2/2}{x} = -\\frac{1}{2}\\).<br>Vậy \\(I = e^{-1/2} = \\frac{1}{\\sqrt{e}}\\)."
  },
  {
    "id": "C1_TL24",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.1a",
    "question": "So sánh hai vô cùng bé \\(f(x) = 1-\\cos 2x\\) và \\(g(x) = x\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương.",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương."
    ],
    "correct": 0,
    "explanation": "Ta có \\(\\lim_{x\\to 0}\\frac{f(x)}{g(x)} = \\lim_{x\\to 0}\\frac{1-\\cos 2x}{x} = \\lim_{x\\to 0}\\frac{2x^2}{x} = 0\\).<br>Vậy \\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\) khi \\(x\\to 0\\)."
  },
  {
    "id": "C1_TL25",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.1b",
    "question": "So sánh hai vô cùng bé \\(f(x) = \\ln(1+\\sin x)\\) và \\(g(x) = 2x\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương.",
      "\\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương.",
      "\\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to 0\\), \\(\\ln(1+\\sin x) \\sim \\sin x \\sim x\\).<br>Suy ra \\(\\lim_{x\\to 0}\\frac{f(x)}{g(x)} = \\lim_{x\\to 0}\\frac{x}{2x} = \\frac{1}{2}\\) (hằng số khác \\(0\\) và khác \\(1\\)).<br>Vậy \\(f(x)\\) và \\(g(x)\\) là hai VCB cùng bậc nhưng không tương đương."
  },
  {
    "id": "C1_TL26",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.1c",
    "question": "So sánh hai vô cùng bé \\(f(x) = \\sqrt{1+x}-\\sqrt{1-x}\\) và \\(g(x) = x^2\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương.",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương."
    ],
    "correct": 1,
    "explanation": "Khi \\(x\\to 0\\), \\(f(x) = \\frac{2x}{\\sqrt{1+x}+\\sqrt{1-x}} \\sim x\\).<br>Khi đó \\(\\lim_{x\\to 0}\\frac{f(x)}{g(x)} = \\lim_{x\\to 0}\\frac{x}{x^2} = \\infty\\). Do đó \\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\)."
  },
  {
    "id": "C1_TL27",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.1d",
    "question": "So sánh hai vô cùng bé \\(f(x) = x-1\\) và \\(g(x) = \\cot\\frac{\\pi x}{2}\\) khi \\(x\\to 1\\).",
    "options": [
      "\\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương.",
      "\\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương."
    ],
    "correct": 3,
    "explanation": "Đặt \\(t = x-1 \\to 0\\). Ta có \\(g(x) = \\cot\\left(\\frac{\\pi}{2}+\\frac{\\pi t}{2}\\right) = -\\tan\\frac{\\pi t}{2} \\sim -\\frac{\\pi}{2}t\\).<br>Suy ra \\(\\lim_{x\\to 1}\\frac{f(x)}{g(x)} = -\\frac{2}{\\pi} \\ne 0, 1\\). Vậy \\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương."
  },
  {
    "id": "C1_TL28",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.1e",
    "question": "So sánh hai vô cùng bé \\(f(x) = 1-\\cos^2 x\\) và \\(g(x) = \\ln(1+x^2)\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương.",
      "\\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương."
    ],
    "correct": 0,
    "explanation": "Ta có \\(f(x) = 1-\\cos^2 x = \\sin^2 x \\sim x^2\\) và \\(g(x) = \\ln(1+x^2) \\sim x^2\\) khi \\(x\\to 0\\).<br>Do đó \\(\\lim_{x\\to 0}\\frac{f(x)}{g(x)} = 1\\), tức hai VCB tương đương nhau."
  },
  {
    "id": "C1_TL29",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.1f",
    "question": "So sánh hai vô cùng bé \\(f(x) = \\sqrt{1+x}-\\sqrt{1-x}\\) và \\(g(x) = \\sin x\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương.",
      "\\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương.",
      "\\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to 0\\): \\(f(x) = \\frac{2x}{\\sqrt{1+x}+\\sqrt{1-x}} \\sim x\\) và \\(g(x) = \\sin x \\sim x\\).<br>Suy ra \\(\\lim_{x\\to 0}\\frac{f(x)}{g(x)} = 1 \\Rightarrow f(x) \\sim g(x)\\)."
  },
  {
    "id": "C1_TL30",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.1g",
    "question": "So sánh hai vô cùng bé \\(f(x) = \\cos\\frac{2}{x} - \\cos\\frac{1}{x}\\) và \\(g(x) = \\frac{1}{x}\\) khi \\(x\\to\\infty\\).",
    "options": [
      "\\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương.",
      "\\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương."
    ],
    "correct": 1,
    "explanation": "Khi \\(x\\to\\infty\\), đặt \\(t = \\frac{1}{x} \\to 0\\). Ta có \\(f = \\cos 2t - \\cos t = (1-\\cos t) - (1-\\cos 2t) \\sim \\frac{t^2}{2} - 2t^2 = -\\frac{3}{2}t^2\\).<br>Do đó \\(\\lim_{t\\to 0}\\frac{f}{t} = 0 \\Rightarrow f(x)\\) là VCB bậc cao hơn \\(g(x)\\)."
  },
  {
    "id": "C1_TL31",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.1h",
    "question": "So sánh hai vô cùng bé \\(f(x) = x\\cos\\frac{1}{x}\\) và \\(g(x) = x\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương.",
      "\\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) không so sánh được với nhau."
    ],
    "correct": 3,
    "explanation": "Xét tỉ số \\(\\frac{f(x)}{g(x)} = \\cos\\frac{1}{x}\\). Khi \\(x\\to 0\\), \\(\\frac{1}{x}\\to\\infty\\) làm cho \\(\\cos\\frac{1}{x}\\) dao động liên tục giữa \\(-1\\) và \\(1\\), không có giới hạn.<br>Vậy hai VCB này không so sánh được với nhau."
  },
  {
    "id": "C1_TL32",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.2a",
    "question": "So sánh hai vô cùng lớn \\(f(x) = e^x + e^{-x}\\) và \\(g(x) = e^x - e^{-x}\\) khi \\(x\\to +\\infty\\).",
    "options": [
      "\\(f(x)\\) và \\(g(x)\\) là hai VCL tương đương.",
      "\\(f(x)\\) là VCL bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) là VCL bậc thấp hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to +\\infty\\), \\(e^{-x} \\to 0\\), nên \\(\\lim_{x\\to +\\infty}\\frac{e^x+e^{-x}}{e^x-e^{-x}} = \\lim_{x\\to +\\infty}\\frac{1+e^{-2x}}{1-e^{-2x}} = 1\\).<br>Vậy \\(f(x)\\) và \\(g(x)\\) là hai VCL tương đương."
  },
  {
    "id": "C1_TL33",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.2b",
    "question": "So sánh hai vô cùng lớn \\(f(x) = e^x + e^{-x}\\) và \\(g(x) = e^x - e^{-x}\\) khi \\(x\\to -\\infty\\).",
    "options": [
      "\\(f(x)\\) và \\(g(x)\\) là hai VCL tương đương.",
      "\\(f(x)\\) là VCL bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương.",
      "\\(f(x)\\) là VCL bậc thấp hơn \\(g(x)\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to -\\infty\\), \\(e^x \\to 0\\), nên \\(\\lim_{x\\to -\\infty}\\frac{e^x+e^{-x}}{e^x-e^{-x}} = \\lim_{x\\to -\\infty}\\frac{e^{2x}+1}{e^{2x}-1} = -1\\).<br>Vì tỉ số bằng \\(-1\\) (khác \\(0\\) và khác \\(1\\)) nên hai VCL này cùng bậc nhưng không tương đương."
  },
  {
    "id": "C1_TL34",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.3a",
    "question": "Tìm phần chính dạng \\(Cx^\\alpha\\) của vô cùng bé \\(f(x) = \\sqrt{1-2x} - 1 + x\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(-x^2\\).",
      "\\(-\\frac{1}{2}x^2\\).",
      "\\(\\frac{1}{2}x^2\\).",
      "\\(2x^2\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng khai triển \\((1+u)^{1/2} = 1 + \\frac{1}{2}u - \\frac{1}{8}u^2 + o(u^2)\\) với \\(u = -2x\\):<br>\\(\\sqrt{1-2x} = 1 - x - \\frac{1}{2}x^2 + o(x^2)\\).<br>Suy ra \\(f(x) = -\\frac{1}{2}x^2 + o(x^2) \\sim -\\frac{1}{2}x^2\\)."
  },
  {
    "id": "C1_TL35",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.3b",
    "question": "Tìm phần chính dạng \\(Cx^\\alpha\\) của vô cùng bé \\(f(x) = \\tan x - \\sin x\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(x^3\\).",
      "\\(-\\frac{1}{2}x^3\\).",
      "\\(\\frac{1}{3}x^3\\).",
      "\\(\\frac{1}{2}x^3\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(\\tan x - \\sin x = \\tan x(1-\\cos x)\\). Khi \\(x\\to 0\\): \\(\\tan x \\sim x\\) và \\(1-\\cos x \\sim \\frac{x^2}{2}\\).<br>Vậy \\(f(x) \\sim x\\cdot\\frac{x^2}{2} = \\frac{1}{2}x^3\\)."
  },
  {
    "id": "C1_TL36",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.3c",
    "question": "Tìm phần chính dạng \\(Cx^\\alpha\\) của vô cùng bé \\(f(x) = e^{x^2} - \\cos x\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(\\frac{3}{2}x^2\\).",
      "\\(\\frac{1}{2}x^2\\).",
      "\\(2x^2\\).",
      "\\(x^2\\)."
    ],
    "correct": 0,
    "explanation": "Tách \\(f(x) = (e^{x^2}-1) + (1-\\cos x)\\). Khi \\(x\\to 0\\): \\(e^{x^2}-1 \\sim x^2\\) và \\(1-\\cos x \\sim \\frac{x^2}{2}\\).<br>Vậy \\(f(x) \\sim x^2 + \\frac{x^2}{2} = \\frac{3}{2}x^2\\)."
  },
  {
    "id": "C1_TL37",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 2.3d",
    "question": "Tìm phần chính dạng \\(Cx^\\alpha\\) của vô cùng bé \\(f(x) = \\sqrt{3}-\\sqrt{2+\\cos x}\\) khi \\(x\\to 0\\).",
    "options": [
      "\\(\\frac{\\sqrt{3}}{6}x^2\\).",
      "\\(\\frac{\\sqrt{3}}{4}x^2\\).",
      "\\(\\frac{\\sqrt{3}}{12}x^2\\).",
      "\\(\\frac{1}{4}x^2\\)."
    ],
    "correct": 2,
    "explanation": "Nhân liên hợp: \\(f(x) = \\frac{1-\\cos x}{\\sqrt{3}+\\sqrt{2+\\cos x}}\\). Khi \\(x\\to 0\\): \\(1-\\cos x \\sim \\frac{x^2}{2}\\) và mẫu tiến tới \\(2\\sqrt{3}\\).<br>Do đó \\(f(x) \\sim \\frac{x^2/2}{2\\sqrt{3}} = \\frac{1}{4\\sqrt{3}}x^2 = \\frac{\\sqrt{3}}{12}x^2\\)."
  },
  {
    "id": "C1_TL38",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 3.1",
    "question": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\frac{2x}{e^{2x}-e^{-x}}, & x\\ne 0 \\\\ a, & x=0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(a = \\frac{1}{3}\\).",
      "\\(a = \\frac{2}{3}\\).",
      "\\(a = 2\\).",
      "Không tồn tại \\(a\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(\\lim_{x\\to 0}\\frac{2x}{e^{2x}-e^{-x}} = \\lim_{x\\to 0}\\frac{2x}{e^{-x}(e^{3x}-1)} = \\lim_{x\\to 0}\\frac{2x}{3x} = \\frac{2}{3}\\).<br>Để hàm số liên tục tại \\(x=0\\) thì \\(a = \\frac{2}{3}\\)."
  },
  {
    "id": "C1_TL39",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 3.2",
    "question": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\frac{x^2-1}{x-1}, & x\\ne 1 \\\\ a, & x=1 \\end{cases}\\) liên tục tại \\(x = 1\\).",
    "options": [
      "\\(a = 0\\).",
      "\\(a = 1\\).",
      "\\(a = -2\\).",
      "\\(a = 2\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(\\lim_{x\\to 1}\\frac{x^2-1}{x-1} = \\lim_{x\\to 1}(x+1) = 2\\).<br>Hàm số liên tục tại \\(x=1 \\Leftrightarrow a = 2\\)."
  },
  {
    "id": "C1_TL40",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 3.3",
    "question": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\frac{1-\\cos\\sqrt{x}}{x}, & x > 0 \\\\ a, & x \\le 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(a = \\frac{1}{2}\\).",
      "\\(a = \\frac{1}{4}\\).",
      "\\(a = 1\\).",
      "Không tồn tại \\(a\\)."
    ],
    "correct": 0,
    "explanation": "Giới hạn phải: \\(\\lim_{x\\to 0^+}\\frac{1-\\cos\\sqrt{x}}{x} = \\lim_{x\\to 0^+}\\frac{(\\sqrt{x})^2/2}{x} = \\frac{1}{2}\\).<br>Giới hạn trái: \\(\\lim_{x\\to 0^-} f(x) = a = f(0)\\). Vậy liên tục tại \\(x=0 \\Leftrightarrow a = \\frac{1}{2}\\)."
  },
  {
    "id": "C1_TL41",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 3.4",
    "question": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\sqrt{1+x}-1}{x}, & x > 0 \\\\ a+2\\cos x, & x \\le 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(a = \\frac{1}{2}\\).",
      "\\(a = \\frac{3}{2}\\).",
      "\\(a = -\\frac{3}{2}\\).",
      "\\(a = -\\frac{1}{2}\\)."
    ],
    "correct": 2,
    "explanation": "\\(\\lim_{x\\to 0^+}\\frac{\\sqrt{1+x}-1}{x} = \\frac{1}{2}\\).<br>Tại \\(x \\le 0\\): \\(\\lim_{x\\to 0^-}(a+2\\cos x) = a+2 = f(0)\\).<br>Hàm số liên tục tại \\(x=0 \\Leftrightarrow a+2 = \\frac{1}{2} \\Leftrightarrow a = -\\frac{3}{2}\\)."
  },
  {
    "id": "C1_TL42",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 3.5",
    "question": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} (x^2-1)\\sin\\frac{\\pi}{x-1}, & x\\ne 1 \\\\ a, & x=1 \\end{cases}\\) liên tục tại \\(x = 1\\).",
    "options": [
      "\\(a = 1\\).",
      "\\(a = 0\\).",
      "\\(a = \\pi\\).",
      "Không tồn tại \\(a\\)."
    ],
    "correct": 1,
    "explanation": "Vì \\(\\left|\\sin\\frac{\\pi}{x-1}\\right| \\le 1\\) và \\(\\lim_{x\\to 1}(x^2-1) = 0\\), theo nguyên lý kẹp ta có \\(\\lim_{x\\to 1} f(x) = 0\\).<br>Vậy hàm số liên tục tại \\(x=1 \\Leftrightarrow a = 0\\)."
  },
  {
    "id": "C1_TL43",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": false,
    "source": "Chương 1 - Tự luận Bài 3.6",
    "question": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\sqrt[3]{1+2x}-1}{x}, & x > 0 \\\\ a+x^2, & x \\le 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(a = \\frac{1}{3}\\).",
      "\\(a = 2\\).",
      "\\(a = 0\\).",
      "\\(a = \\frac{2}{3}\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x\\to 0^+\\): \\(\\sqrt[3]{1+2x}-1 \\sim \\frac{1}{3}(2x) = \\frac{2}{3}x\\), nên \\(\\lim_{x\\to 0^+} f(x) = \\frac{2}{3}\\).<br>Tại \\(x \\le 0\\): \\(\\lim_{x\\to 0^-}(a+x^2) = a = f(0) \\Rightarrow a = \\frac{2}{3}\\)."
  },
  {
    "id": "C2_02",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Câu 2",
    "question": "Tính đạo hàm của hàm số \\(f(x) = \\frac{e^x}{\\sin x}\\).",
    "options": [
      "\\(f'(x) = \\frac{e^x(\\sin x - \\cos x)}{\\sin^2 x}\\).",
      "\\(f'(x) = \\frac{e^x(\\sin x + \\cos x)}{\\sin^2 x}\\).",
      "\\(f'(x) = \\frac{e^x(-\\sin x + \\cos x)}{\\sin^2 x}\\).",
      "\\(f'(x) = \\frac{e^x}{\\cos x}\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng quy tắc đạo hàm thương \\(\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}\\):<br>\\(f'(x) = \\frac{e^x\\sin x - e^x\\cos x}{\\sin^2 x} = \\frac{e^x(\\sin x - \\cos x)}{\\sin^2 x}\\)."
  },
  {
    "id": "C2_03",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Câu 3",
    "question": "Tính đạo hàm của hàm số \\(f(x) = (1+x)^x, x > 1\\).",
    "options": [
      "\\(f'(x) = (1+x)^x\\left[\\ln(1+x) + \\frac{x}{x+1}\\right]\\).",
      "\\(f'(x) = (1+x)^x\\left[\\ln(1+x) - \\frac{x}{x+1}\\right]\\).",
      "\\(f'(x) = \\ln(1+x) + \\frac{x}{x+1}\\).",
      "\\(f'(x) = \\ln(1+x) - \\frac{x}{x+1}\\)."
    ],
    "correct": 0,
    "explanation": "Lấy logarit tự nhiên: \\(\\ln f(x) = x\\ln(1+x)\\). Đạo hàm hai vế:<br>\\(\\frac{f'(x)}{f(x)} = \\ln(1+x) + \\frac{x}{x+1} \\Rightarrow f'(x) = (1+x)^x\\left[\\ln(1+x) + \\frac{x}{x+1}\\right]\\)."
  },
  {
    "id": "C2_04",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Câu 4",
    "question": "Tính đạo hàm cấp \\(n\\) của hàm số \\(y = e^{-3x}\\).",
    "options": [
      "\\(y^{(n)}(x) = (-3)^n e^{3x}\\).",
      "\\(y^{(n)}(x) = (-3)^{n+1} e^{-3x}\\).",
      "\\(y^{(n)}(x) = (-3)^{n-1} e^{-3x}\\).",
      "\\(y^{(n)}(x) = (-3)^n e^{-3x}\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(y' = -3e^{-3x}, y'' = (-3)^2 e^{-3x}, \\dots\\) Bằng quy nạp suy ra \\(y^{(n)}(x) = (-3)^n e^{-3x}\\)."
  },
  {
    "id": "C2_05",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Câu 5",
    "question": "Tính đạo hàm cấp \\(n\\) của hàm số \\(f(x) = \\ln|x+2|\\).",
    "options": [
      "\\(f^{(n)}(x) = \\frac{(-1)^n n!}{(x+2)^n}\\).",
      "\\(f^{(n)}(x) = \\frac{(-1)^n (n-1)!}{(x+2)^n}\\).",
      "\\(f^{(n)}(x) = \\frac{(-1)^{n-1} (n-1)!}{(x+2)^n}\\).",
      "\\(f^{(n)}(x) = \\frac{(-1)^{n-1} (n+1)!}{(x+2)^n}\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(f'(x) = \\frac{1}{x+2}, f''(x) = \\frac{-1}{(x+2)^2}, f'''(x) = \\frac{(-1)^2 2!}{(x+2)^3}\\).<br>Công thức tổng quát: \\(f^{(n)}(x) = \\frac{(-1)^{n-1}(n-1)!}{(x+2)^n}\\)."
  },
  {
    "id": "C2_06",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Câu 6",
    "question": "Tính đạo hàm cấp \\(n\\) của hàm số \\(f(x) = \\ln|x^2-3x+2|\\).",
    "options": [
      "\\(f^{(n)}(x) = (-1)^n (n-1)!\\left[\\frac{1}{(x-1)^n} + \\frac{1}{(x-2)^n}\\right]\\).",
      "\\(f^{(n)}(x) = (-1)^{n-1} (n-1)!\\left[\\frac{1}{(x-1)^n} + \\frac{1}{(x-2)^n}\\right]\\).",
      "\\(f^{(n)}(x) = (-1)^{n-1} (n+1)!\\left[\\frac{1}{(x-1)^n} + \\frac{1}{(x-2)^n}\\right]\\).",
      "\\(f^{(n)}(x) = (-1)^{n-1} n!\\left[\\frac{1}{(x-1)^n} + \\frac{1}{(x-2)^n}\\right]\\)."
    ],
    "correct": 1,
    "explanation": "Phân tích \\(f(x) = \\ln|(x-1)(x-2)| = \\ln|x-1| + \\ln|x-2|\\).<br>Áp dụng công thức \\(\\left(\\ln|x-a|\\right)^{(n)} = \\frac{(-1)^{n-1}(n-1)!}{(x-a)^n}\\) ta được đáp án B."
  },
  {
    "id": "C2_07",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Câu 7",
    "question": "Tính \\(y' = \\frac{dy}{dx}\\) của hàm số \\(y = y(x)\\) cho bởi phương trình tham số \\(\\begin{cases} x = \\cos t \\\\ y = \\sin^2 t \\end{cases}, t \\in (0;\\pi)\\).",
    "options": [
      "\\(y' = 2\\sin t\\).",
      "\\(y' = 2\\sin t\\cos t\\).",
      "\\(y' = 2x\\).",
      "\\(y' = -2x\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng công thức đạo hàm hàm tham số: \\(x'_t = -\\sin t\\), \\(y'_t = 2\\sin t\\cos t\\). Suy ra \\(y'_x = \\frac{y'_t}{x'_t} = \\frac{2\\sin t\\cos t}{-\\sin t} = -2\\cos t = -2x\\)."
  },
  {
    "id": "C2_08",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Câu 8",
    "question": "Tính \\(y'\\left(\\frac{\\pi}{3}\\right) = \\left.\\frac{dy}{dx}\\right|_{x=\\frac{\\pi}{3}}\\) của hàm \\(y = y(x)\\) cho bởi phương trình tham số \\(\\begin{cases} x = \\arctan t \\\\ y = \\frac{t^2}{2} \\end{cases}\\).",
    "options": [
      "\\(y'\\left(\\frac{\\pi}{3}\\right) = 4\\sqrt{3}\\).",
      "\\(y'\\left(\\frac{\\pi}{3}\\right) = 2\\sqrt{3}\\).",
      "\\(y'\\left(\\frac{\\pi}{3}\\right) = 3\\sqrt{3}\\).",
      "\\(y'\\left(\\frac{\\pi}{3}\\right) = 0\\)."
    ],
    "correct": 0,
    "explanation": "Tại \\(x = \\frac{\\pi}{3} \\Rightarrow \\arctan t = \\frac{\\pi}{3} \\Rightarrow t = \\sqrt{3}\\).<br>Ta có \\(y'_x = \\frac{y'_t}{x'_t} = \\frac{t}{\\frac{1}{1+t^2}} = t(1+t^2)\\). Thay \\(t = \\sqrt{3}\\) được \\(\\sqrt{3}(1+3) = 4\\sqrt{3}\\)."
  },
  {
    "id": "C2_09",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Câu 9",
    "question": "Tính \\(y' = \\frac{dy}{dx}\\) của hàm \\(y = y(x)\\) cho bởi phương trình tham số \\(\\begin{cases} x = \\arctan t \\\\ y = \\ln t \\end{cases}\\) với \\(t > 0\\).",
    "options": [
      "\\(y'(x) = \\frac{t}{1+t^2}\\).",
      "\\(y'(x) = -\\frac{1+t^2}{t}\\).",
      "\\(y'(x) = \\frac{1+t^2}{t}\\).",
      "\\(y'(x) = -\\frac{t}{1+t^2}\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(y'_x = \\frac{y'_t}{x'_t} = \\frac{\\frac{1}{t}}{\\frac{1}{1+t^2}} = \\frac{1+t^2}{t}\\). (Lưu ý: đề ghi ký hiệu \\(y'(x)\\) nghĩa là đạo hàm \\(y\\) theo biến \\(x\\))."
  },
  {
    "id": "C2_10",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Câu 10",
    "question": "Tính \\(y'\\left(\\frac{\\pi}{4}\\right) = \\left.\\frac{dy}{dx}\\right|_{x=\\frac{\\pi}{4}}\\) của hàm \\(y = y(x)\\) cho bởi phương trình tham số \\(\\begin{cases} x = \\arctan t \\\\ y = \\ln t \\end{cases}\\).",
    "options": [
      "\\(y'\\left(\\frac{\\pi}{4}\\right) = 1\\).",
      "\\(y'\\left(\\frac{\\pi}{4}\\right) = 2\\).",
      "\\(y'\\left(\\frac{\\pi}{4}\\right) = 3\\).",
      "\\(y'\\left(\\frac{\\pi}{4}\\right) = 4\\)."
    ],
    "correct": 1,
    "explanation": "Tại \\(x = \\frac{\\pi}{4} \\Rightarrow \\arctan t = \\frac{\\pi}{4} \\Rightarrow t = 1\\).<br>Ta có \\(y'_x = \\frac{y'_t}{x'_t} = \\frac{1+t^2}{t}\\). Thay \\(t = 1\\) được \\(y'\\left(\\frac{\\pi}{4}\\right) = \\frac{1+1}{1} = 2\\)."
  },
  {
    "id": "C2_11",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Câu 11",
    "question": "Tính vi phân của hàm \\(y = (3x)^x\\).",
    "options": [
      "\\(dy = (3x)^x(\\ln 3x + 3)dx\\).",
      "\\(dy = (\\ln 3x + 1)dx\\).",
      "\\(dy = (3x)^x(\\ln 3x + 1)dx\\).",
      "\\(dy = (\\ln 3x + 3)dx\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(\\ln y = x\\ln(3x) \\Rightarrow \\frac{y'}{y} = \\ln(3x) + x\\cdot\\frac{3}{3x} = \\ln(3x) + 1\\).<br>Vậy \\(dy = y'dx = (3x)^x(\\ln 3x + 1)dx\\)."
  },
  {
    "id": "C2_12",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Câu 12",
    "question": "Tính vi phân \\(dy\\) của hàm \\(y = \\arctan\\left(\\frac{\\ln x}{3}\\right)\\).",
    "options": [
      "\\(dy = -\\frac{3}{x(9+\\ln^2 x)}dx\\).",
      "\\(dy = \\frac{3}{x(1+\\ln^2 x)}dx\\).",
      "\\(dy = \\frac{1}{x(9+\\ln^2 x)}dx\\).",
      "\\(dy = \\frac{3}{x(9+\\ln^2 x)}dx\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(y' = \\frac{\\left(\\frac{\\ln x}{3}\\right)'}{1 + \\left(\\frac{\\ln x}{3}\\right)^2} = \\frac{\\frac{1}{3x}}{\\frac{9+\\ln^2 x}{9}} = \\frac{3}{x(9+\\ln^2 x)} \\Rightarrow dy = \\frac{3}{x(9+\\ln^2 x)}dx\\)."
  },
  {
    "id": "C2_13",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Câu 13",
    "question": "Tính vi phân cấp 2 của hàm \\(y = \\ln(1+x^2)\\).",
    "options": [
      "\\(d^2y = \\frac{2x^2-2}{(1+x^2)^2}dx^2\\).",
      "\\(d^2y = \\frac{2x^2+2}{(1+x^2)^2}dx^2\\).",
      "\\(d^2y = \\frac{2-2x^2}{(1+x^2)^2}dx^2\\).",
      "\\(d^2y = -\\frac{2x^2+2}{(1+x^2)^2}dx^2\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(y' = \\frac{2x}{1+x^2} \\Rightarrow y'' = \\frac{2(1+x^2) - 2x(2x)}{(1+x^2)^2} = \\frac{2-2x^2}{(1+x^2)^2} \\Rightarrow d^2y = \\frac{2-2x^2}{(1+x^2)^2}dx^2\\)."
  },
  {
    "id": "C2_14",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Câu 14",
    "question": "Tính vi phân cấp 2 của hàm \\(y = \\arctan(x^2)\\).",
    "options": [
      "\\(d^2y = \\frac{2+6x^4}{(1+x^4)^2}dx^2\\).",
      "\\(d^2y = \\frac{2-6x^4}{(1+x^4)^2}dx^2\\).",
      "\\(d^2y = \\frac{6x^4-2}{(1+x^4)^2}dx^2\\).",
      "\\(d^2y = -\\frac{2+6x^4}{(1+x^4)^2}dx^2\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(y' = \\frac{2x}{1+x^4} \\Rightarrow y'' = \\frac{2(1+x^4) - 2x(4x^3)}{(1+x^4)^2} = \\frac{2-6x^4}{(1+x^4)^2} \\Rightarrow d^2y = \\frac{2-6x^4}{(1+x^4)^2}dx^2\\)."
  },
  {
    "id": "C2_15",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 15",
    "question": "Tìm giới hạn \\(\\lim_{x\\to 1}\\frac{\\sqrt[2024]{x} - 1}{\\sqrt[2025]{x} - 1}\\)",
    "options": [
      "\\(\\frac{2024}{2025}\\).",
      "\\(\\frac{2025}{2024}\\).",
      "0.",
      "\\(+\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng quy tắc L'Hospital: \\(\\lim_{x\\to 1}\\frac{\\frac{1}{2024}x^{\\frac{1}{2024}-1}}{\\frac{1}{2025}x^{\\frac{1}{2025}-1}} = \\frac{2025}{2024}\\)."
  },
  {
    "id": "C2_16",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Câu 16",
    "question": "Xác định \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{e^{2x}-2x-1}{\\sin^2 x}, & \\text{nếu } x \\in (-1;1)\\setminus\\{0\\} \\\\ 3m-1, & \\text{nếu } x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 1\\).",
      "\\(m = 2\\).",
      "\\(m = 3\\).",
      "\\(m = 0\\)."
    ],
    "correct": 0,
    "explanation": "Thay \\(\\sin^2 x \\sim x^2\\) và dùng L'Hospital: \\(\\lim_{x\\to 0}\\frac{e^{2x}-2x-1}{x^2} = \\lim_{x\\to 0}\\frac{2e^{2x}-2}{2x} = 2\\).<br>Để hàm số liên tục tại \\(x = 0\\): \\(3m - 1 = 2 \\Leftrightarrow m = 1\\)."
  },
  {
    "id": "C2_17",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 17",
    "question": "Xác định \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{e^{-2x}+e^{2x}-2}{2x^2}, & \\text{nếu } x \\ne 0 \\\\ 2m, & \\text{nếu } x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 0\\).",
      "\\(m = 2\\).",
      "\\(m = 3\\).",
      "\\(m = 1\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng quy tắc L'Hospital 2 lần: \\(\\lim_{x\\to 0}\\frac{e^{-2x}+e^{2x}-2}{2x^2} = \\lim_{x\\to 0}\\frac{-2e^{-2x}+2e^{2x}}{4x} = \\lim_{x\\to 0}\\frac{4e^{-2x}+4e^{2x}}{4} = 2\\).<br>Để hàm số liên tục: \\(2m = 2 \\Leftrightarrow m = 1\\)."
  },
  {
    "id": "C2_18",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 18",
    "question": "Xác định \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\ln(1+x)-x}{\\sin^2 x}, & \\text{nếu } -1 < x < 0 \\\\ m - \\frac{1}{2}, & \\text{nếu } x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 3\\).",
      "\\(m = 2\\).",
      "\\(m = 1\\).",
      "\\(m = 0\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng L'Hospital: \\(\\lim_{x\\to 0^-}\\frac{\\ln(1+x)-x}{x^2} = \\lim_{x\\to 0^-}\\frac{\\frac{1}{1+x}-1}{2x} = -\\frac{1}{2}\\).<br>Để hàm liên tục: \\(m - \\frac{1}{2} = -\\frac{1}{2} \\Leftrightarrow m = 0\\)."
  },
  {
    "id": "C2_19",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 19",
    "question": "Tính giới hạn \\(\\lim_{x\\to 0}\\left(\\frac{\\tan x}{x}\\right)^{\\frac{1}{x}}\\).",
    "options": [
      "\\(1\\).",
      "\\(\\sqrt[3]{e}\\).",
      "\\(\\sqrt{e}\\).",
      "\\(e\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(1^\\infty\\): Số mũ của \\(e\\) là \\(\\lim_{x\\to 0}\\frac{\\tan x - x}{x^2} = \\lim_{x\\to 0}\\frac{x^3/3}{x^2} = 0\\). Vậy giới hạn bằng \\(e^0 = 1\\)."
  },
  {
    "id": "C2_20",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 20",
    "question": "Tính giới hạn \\(\\lim_{x\\to -2}\\frac{\\sqrt[3]{x-6}+2}{x^3+8}\\).",
    "options": [
      "\\(-\\frac{1}{144}\\).",
      "\\(\\frac{1}{144}\\).",
      "\\(\\frac{1}{36}\\).",
      "\\(-\\frac{1}{36}\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng quy tắc L'Hospital tại \\(x = -2\\):<br>\\(\\lim_{x\\to -2}\\frac{\\frac{1}{3\\sqrt[3]{(x-6)^2}}}{3x^2} = \\frac{\\frac{1}{3\\cdot 4}}{3\\cdot 4} = \\frac{1}{144}\\)."
  },
  {
    "id": "C2_21",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 21",
    "question": "Tính giới hạn \\(\\lim_{x\\to 0}\\frac{\\sqrt[5]{32+2x}-2}{\\sqrt[4]{x+16}-2}\\).",
    "options": [
      "\\(\\frac{2}{5}\\).",
      "\\(-\\frac{2}{5}\\).",
      "\\(\\frac{4}{5}\\).",
      "\\(-\\frac{4}{5}\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng quy tắc L'Hospital tại \\(x = 0\\):<br>\\(\\lim_{x\\to 0}\\frac{\\frac{2}{5(32+2x)^{4/5}}}{\\frac{1}{4(x+16)^{3/4}}} = \\frac{2/(5\\cdot 16)}{1/(4\\cdot 8)} = \\frac{1/40}{1/32} = \\frac{4}{5}\\)."
  },
  {
    "id": "C2_22",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 22",
    "question": "Tính giới hạn \\(\\lim_{x\\to 0}\\frac{x^2}{\\sqrt[5]{1+5x}-1-x}\\).",
    "options": [
      "\\(\\frac{2}{5}\\).",
      "\\(-\\frac{2}{5}\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(-\\frac{1}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng quy tắc L'Hospital 2 lần:<br>\\(\\lim_{x\\to 0}\\frac{2x}{(1+5x)^{-4/5}-1} = \\lim_{x\\to 0}\\frac{2}{-4(1+5x)^{-9/5}} = -\\frac{1}{2}\\)."
  },
  {
    "id": "C2_23",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 23",
    "question": "Tính giới hạn \\(\\lim_{x\\to 0^+}(\\cos 2x + x^2)^{\\cot^3 x}\\).",
    "options": [
      "0.",
      "1.",
      "2.",
      "\\(+\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(1^\\infty\\): Số mũ của \\(e\\) là \\(\\lim_{x\\to 0^+}\\frac{\\cos 2x - 1 + x^2}{\\tan^3 x}\\).<br>Vì \\(\\cos 2x - 1 \\sim -\\frac{(2x)^2}{2} = -2x^2\\), nên tử \\(\\sim -2x^2 + x^2 = -x^2\\).<br>Do đó \\(\\lim_{x\\to 0^+}\\frac{-x^2}{x^3} = \\lim_{x\\to 0^+}\\left(-\\frac{1}{x}\\right) = -\\infty \\Rightarrow e^{-\\infty} = 0\\)."
  },
  {
    "id": "C2_24",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 24",
    "question": "Tính giới hạn \\(\\lim_{x\\to 0}(\\cos x + \\sin^2 x)^{\\cot^2 x}\\).",
    "options": [
      "\\(e\\).",
      "\\(\\sqrt{e}\\).",
      "\\(\\sqrt[3]{e}\\).",
      "\\(\\sqrt[4]{e}\\)."
    ],
    "correct": 1,
    "explanation": "Dạng \\(1^\\infty\\): Số mũ của \\(e\\) là \\(\\lim_{x\\to 0}\\frac{(\\cos x - 1) + \\sin^2 x}{\\tan^2 x} = \\lim_{x\\to 0}\\frac{-x^2/2 + x^2}{x^2} = \\frac{1}{2}\\).<br>Vậy giới hạn bằng \\(e^{1/2} = \\sqrt{e}\\)."
  },
  {
    "id": "C2_25",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Câu 25",
    "question": "Xác định \\(a, b\\) để hàm số \\(f(x) = \\begin{cases} x(x-1)+1, & \\text{nếu } x \\ge 0 \\\\ ax+b, & \\text{nếu } x < 0 \\end{cases}\\) có đạo hàm tại \\(x = 0\\).",
    "options": [
      "\\(a = -1; b = 1\\).",
      "\\(a = 1; b = 1\\).",
      "\\(a = -1; b = -1\\).",
      "\\(a = 1; b = -1\\)."
    ],
    "correct": 0,
    "explanation": "• Điều kiện liên tục tại \\(x = 0\\): \\(\\lim_{x\\to 0^-}(ax+b) = f(0) \\Leftrightarrow b = 1\\).<br>• Điều kiện đạo hàm hai phía bằng nhau tại \\(x = 0\\): Với \\(x > 0, f'(x) = 2x - 1 \\Rightarrow f'_+(0) = -1\\); với \\(x < 0, f'(x) = a \\Rightarrow f'_-(0) = a\\). Vậy \\(a = -1; b = 1\\)."
  },
  {
    "id": "C2_26",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Câu 26",
    "question": "Tính \\(y''(1) = \\left.\\frac{d^2y}{dx^2}\\right|_{x=1}\\) của hàm \\(y = y(x)\\) cho bởi phương trình tham số \\(\\begin{cases} x = \\ln t \\\\ y = t^3 \\end{cases}\\) với \\(t > 0\\).",
    "options": [
      "\\(y''(1) = 9e^2\\).",
      "\\(y''(1) = 9e^3\\).",
      "\\(y''(1) = 9e\\).",
      "\\(y''(1) = 9e^4\\)."
    ],
    "correct": 1,
    "explanation": "Từ \\(x = \\ln t \\Rightarrow t = e^x \\Rightarrow y = (e^x)^3 = e^{3x}\\).<br>Đạo hàm cấp 1 và cấp 2 theo \\(x\\): \\(y'(x) = 3e^{3x} \\Rightarrow y''(x) = 9e^{3x}\\).<br>Tại \\(x = 1 \\Rightarrow y''(1) = 9e^3\\)."
  },
  {
    "id": "C2_TL01",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Bài 1.2 (Trọng tâm)",
    "question": "Cho hàm số \\(y = x(x-1)(x-2)\\cdots(x-2020)(x-2021)\\). Tính \\(y'(0)\\).",
    "options": [
      "\\(y'(0) = 2021!\\).",
      "\\(y'(0) = -2021!\\).",
      "\\(y'(0) = 0\\).",
      "\\(y'(0) = -2020!\\)."
    ],
    "correct": 1,
    "explanation": "Theo định nghĩa đạo hàm tại \\(x = 0\\):<br>\\(y'(0) = \\lim_{x\\to 0}\\frac{y(x) - y(0)}{x} = \\lim_{x\\to 0}(x-1)(x-2)\\cdots(x-2021) = (-1)(-2)\\cdots(-2021) = -2021!\\)."
  },
  {
    "id": "C2_TL02",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Bài 1.3 (Trọng tâm)",
    "question": "Tính đạo hàm một phía \\(f'_+(0), f'_-(0)\\) của hàm số \\(f(x) = \\begin{cases} \\frac{x}{1+e^{1/x}}, & \\text{nếu } x \\ne 0 \\\\ 0, & \\text{nếu } x = 0 \\end{cases}\\).",
    "options": [
      "\\(f'_+(0) = 0; f'_-(0) = 1\\).",
      "\\(f'_+(0) = 1; f'_-(0) = 0\\).",
      "\\(f'_+(0) = 0; f'_-(0) = 0\\).",
      "\\(f'_+(0) = 1; f'_-(0) = \\frac{1}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Theo định nghĩa: \\(\\frac{f(x)-f(0)}{x} = \\frac{1}{1+e^{1/x}}\\).<br>• Khi \\(x \\to 0^+ \\Rightarrow e^{1/x} \\to +\\infty \\Rightarrow f'_+(0) = 0\\).<br>• Khi \\(x \\to 0^- \\Rightarrow e^{1/x} \\to 0 \\Rightarrow f'_-(0) = \\frac{1}{1+0} = 1\\)."
  },
  {
    "id": "C2_TL03",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Bài 1.4a (Trọng tâm)",
    "question": "Tính đạo hàm \\(y'_x = \\frac{dy}{dx}\\) tại \\(t = 0\\) của hàm số cho dưới dạng tham số \\(\\begin{cases} x = e^t\\cos 2t \\\\ y = e^t\\sin 2t \\end{cases}\\).",
    "options": [
      "\\(y'_x(0) = 2\\).",
      "\\(y'_x(0) = 1\\).",
      "\\(y'_x(0) = -2\\).",
      "\\(y'_x(0) = \\frac{1}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(x'_t = e^t(\\cos 2t - 2\\sin 2t) \\Rightarrow x'_t(0) = 1\\).<br>\\(y'_t = e^t(\\sin 2t + 2\\cos 2t) \\Rightarrow y'_t(0) = 2\\).<br>Vậy \\(y'_x(0) = \\frac{y'_t(0)}{x'_t(0)} = \\frac{2}{1} = 2\\)."
  },
  {
    "id": "C2_TL04",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Bài 1.4e (Trọng tâm)",
    "question": "Cho hàm số tham số \\(\\begin{cases} x = t + e^t \\\\ y = t^2 + 2t^3 \\end{cases}\\). Tính \\(y'_x\\) và \\(y''_{xx}\\) tại \\(t = 0\\).",
    "options": [
      "\\(y'_x(0) = 0; y''_{xx}(0) = \\frac{1}{2}\\).",
      "\\(y'_x(0) = 0; y''_{xx}(0) = 1\\).",
      "\\(y'_x(0) = 1; y''_{xx}(0) = \\frac{1}{2}\\).",
      "\\(y'_x(0) = 0; y''_{xx}(0) = \\frac{1}{4}\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(x'_t = 1 + e^t, y'_t = 2t + 6t^2 \\Rightarrow y'_x = \\frac{2t+6t^2}{1+e^t} \\Rightarrow y'_x(0) = 0\\).<br>Đạo hàm cấp 2: \\(y''_{xx} = \\frac{(y'_x)'_t}{x'_t}\\). Tại \\(t = 0\\), \\((y'_x)'_t(0) = \\frac{2(1+1) - 0}{2^2} = 1\\) và \\(x'_t(0) = 2 \\Rightarrow y''_{xx}(0) = \\frac{1}{2}\\)."
  },
  {
    "id": "C2_TL05",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Bài 2.6 (Trọng tâm)",
    "question": "Xét tính liên tục và khả vi tại \\(x = 1\\) của hàm số \\(y(x) = \\begin{cases} x^2 e^{1-x^2}, & \\text{nếu } x \\le 1 \\\\ \\frac{1}{x}, & \\text{nếu } x > 1 \\end{cases}\\).",
    "options": [
      "Hàm số liên tục tại \\(x = 1\\) nhưng không khả vi tại \\(x = 1\\).",
      "Hàm số khả vi tại \\(x = 1\\) và \\(y'(1) = 0\\).",
      "Hàm số khả vi tại \\(x = 1\\) và \\(y'(1) = -1\\).",
      "Hàm số không liên tục tại \\(x = 1\\)."
    ],
    "correct": 0,
    "explanation": "• Tại \\(x = 1\\): \\(\\lim_{x\\to 1^+} \\frac{1}{x} = 1 = y(1)\\) nên hàm số liên tục tại \\(x = 1\\).<br>• Đạo hàm trái: \\(y'_-(1) = \\left.(2x - 2x^3)e^{1-x^2}\\right|_{x=1} = 0\\). Đạo hàm phải: \\(y'_+(1) = \\left.\\left(-\\frac{1}{x^2}\\right)\\right|_{x=1} = -1 \\ne 0\\). Vậy hàm số không khả vi tại \\(x = 1\\)."
  },
  {
    "id": "C2_TL06",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Bài 2.7 (Trọng tâm)",
    "question": "Xét tính khả vi tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} x^2\\arctan\\frac{1}{x}, & \\text{nếu } x \\ne 0 \\\\ 0, & \\text{nếu } x = 0 \\end{cases}\\). Chọn khẳng định đúng.",
    "options": [
      "Hàm số khả vi tại \\(x = 0\\) và \\(f'(0) = 0\\).",
      "Hàm số khả vi tại \\(x = 0\\) và \\(f'(0) = \\frac{\\pi}{2}\\).",
      "Hàm số không khả vi tại \\(x = 0\\).",
      "Hàm số khả vi tại \\(x = 0\\) và \\(f'(0) = 1\\)."
    ],
    "correct": 0,
    "explanation": "Xét giới hạn tỉ số số gia: \\(\\lim_{x\\to 0}\\frac{f(x)-f(0)}{x} = \\lim_{x\\to 0} x\\arctan\\frac{1}{x} = 0\\) (do \\(x \\to 0\\) và \\(\\left|\\arctan\\frac{1}{x}\\right| \\le \\frac{\\pi}{2}\\) bị chặn). Vậy hàm số khả vi tại \\(x = 0\\) và \\(f'(0) = 0\\)."
  },
  {
    "id": "C2_TL07",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Bài 2.8 (Trọng tâm)",
    "question": "Tìm \\(a, b\\) để hàm số \\(f(x) = \\begin{cases} x^2 - 3x + 4, & \\text{nếu } x < 2 \\\\ ax + b, & \\text{nếu } x \\ge 2 \\end{cases}\\) khả vi trên \\(\\mathbb{R}\\).",
    "options": [
      "\\(a = 1; b = 0\\).",
      "\\(a = 1; b = 2\\).",
      "\\(a = -1; b = 4\\).",
      "\\(a = 2; b = -2\\)."
    ],
    "correct": 0,
    "explanation": "• Điều kiện đạo hàm tại \\(x = 2\\): \\(a = \\left.(2x-3)\\right|_{x=2} = 1\\).<br>• Điều kiện liên tục tại \\(x = 2\\): \\(2a + b = 2^2 - 3(2) + 4 = 2 \\Rightarrow 2(1) + b = 2 \\Rightarrow b = 0\\)."
  },
  {
    "id": "C2_TL08",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Bài 3.2 (Trọng tâm)",
    "question": "Cho hàm số \\(f(x) = \\ln(1-3x)\\). Tính đạo hàm cấp cao \\(f^{(n)}(0)\\) với \\(n \\ge 1\\).",
    "options": [
      "\\(f^{(n)}(0) = -3^n (n-1)!\\).",
      "\\(f^{(n)}(0) = (-1)^{n-1} 3^n (n-1)!\\).",
      "\\(f^{(n)}(0) = -3^n n!\\).",
      "\\(f^{(n)}(0) = 3^n (n-1)!\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(f'(x) = \\frac{-3}{1-3x}, f''(x) = \\frac{-3^2 \\cdot 1!}{(1-3x)^2}, \\dots, f^{(n)}(x) = \\frac{-3^n (n-1)!}{(1-3x)^n}\\).<br>Thay \\(x = 0\\) ta được \\(f^{(n)}(0) = -3^n (n-1)!\\)."
  },
  {
    "id": "C2_TL09",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Bài 3.3 (Trọng tâm)",
    "question": "Cho hàm số \\(y = \\frac{x^4}{2-x}\\). Tính vi phân cấp 4 là \\(d^4y\\).",
    "options": [
      "\\(d^4y = \\frac{384}{(2-x)^5}dx^4\\).",
      "\\(d^4y = \\frac{24}{(2-x)^5}dx^4\\).",
      "\\(d^4y = -\\frac{384}{(2-x)^5}dx^4\\).",
      "\\(d^4y = \\frac{192}{(2-x)^5}dx^4\\)."
    ],
    "correct": 0,
    "explanation": "Chia đa thức: \\(y = \\frac{x^4-16+16}{2-x} = -(x^3+2x^2+4x+8) + \\frac{16}{2-x}\\).<br>Đạo hàm cấp 4 của đa thức bậc 3 bằng \\(0\\), còn \\(\\left(\\frac{16}{2-x}\\right)^{(4)} = \\frac{16 \\cdot 4!}{(2-x)^5} = \\frac{384}{(2-x)^5}\\)."
  },
  {
    "id": "C2_TL10",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Bài 4.8 (Trọng tâm)",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\left(\\frac{\\sin x}{x}\\right)^{\\frac{1}{x^2}}\\).",
    "options": [
      "\\(e^{-\\frac{1}{6}}\\).",
      "\\(e^{-\\frac{1}{3}}\\).",
      "\\(e^{-\\frac{1}{2}}\\).",
      "1."
    ],
    "correct": 0,
    "explanation": "Dạng \\(1^\\infty\\): Số mũ của \\(e\\) là \\(\\lim_{x\\to 0}\\frac{\\sin x - x}{x^3}\\). Áp dụng L'Hospital: \\(\\lim_{x\\to 0}\\frac{\\cos x - 1}{3x^2} = \\lim_{x\\to 0}\\frac{-x^2/2}{3x^2} = -\\frac{1}{6}\\). Vậy \\(I = e^{-1/6}\\)."
  },
  {
    "id": "C2_TL11",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Bài 4.17 (Trọng tâm)",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\left(\\frac{1}{x^2} - \\frac{1}{\\sin^2 x}\\right)\\).",
    "options": [
      "\\(-\\frac{1}{3}\\).",
      "\\(\\frac{1}{3}\\).",
      "\\(-\\frac{1}{6}\\).",
      "0."
    ],
    "correct": 0,
    "explanation": "Quy đồng đưa về dạng \\(\\frac{0}{0}\\): \\(I = \\lim_{x\\to 0}\\frac{\\sin^2 x - x^2}{x^2\\sin^2 x} = \\lim_{x\\to 0}\\frac{\\sin^2 x - x^2}{x^4}\\). Áp dụng quy tắc L'Hospital liên tiếp: \\(I = \\lim_{x\\to 0}\\frac{\\sin 2x - 2x}{4x^3} = \\lim_{x\\to 0}\\frac{2\\cos 2x - 2}{12x^2} = \\lim_{x\\to 0}\\frac{-4\\sin 2x}{24x} = -\\frac{1}{3}\\)."
  },
  {
    "id": "C2_TL12",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1a",
    "question": "Tính đạo hàm của hàm số \\(y(x) = x|x|\\) trên \\(\\mathbb{R}\\).",
    "options": [
      "\\(y'(x) = 2|x|\\) với mọi \\(x\\in\\mathbb{R}\\).",
      "\\(y'(x) = 2x\\) với mọi \\(x\\in\\mathbb{R}\\).",
      "Không tồn tại \\(y'(0)\\).",
      "\\(y'(x) = |x|\\) với mọi \\(x\\in\\mathbb{R}\\)."
    ],
    "correct": 0,
    "explanation": "• Với \\(x > 0\\): \\(y = x^2 \\Rightarrow y' = 2x = 2|x|\\).<br>• Với \\(x < 0\\): \\(y = -x^2 \\Rightarrow y' = -2x = 2|x|\\).<br>• Tại \\(x = 0\\): \\(y'(0) = \\lim_{x\\to 0}\\frac{x|x|-0}{x} = \\lim_{x\\to 0}|x| = 0 = 2|0|\\).<br>Vậy \\(y'(x) = 2|x|\\) với mọi \\(x\\in\\mathbb{R}\\)."
  },
  {
    "id": "C2_TL13",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1b",
    "question": "Xét tính khả vi và đạo hàm của hàm số \\(y(x) = |(x-1)^2(x+1)|\\). Khẳng định nào sau đây đúng?",
    "options": [
      "Hàm số không khả vi tại cả \\(x = 1\\) và \\(x = -1\\).",
      "Hàm số khả vi tại cả \\(x = 1\\) và \\(x = -1\\).",
      "Hàm số khả vi tại \\(x = 1\\) nhưng không khả vi tại \\(x = -1\\).",
      "Hàm số khả vi tại \\(x = -1\\) nhưng không khả vi tại \\(x = 1\\)."
    ],
    "correct": 2,
    "explanation": "Do \\(y(x) = (x-1)^2|x+1|\\):<br>• Tại \\(x = 1\\): \\((x-1)^2\\) có bội chẵn (luôn không âm), và trong lân cận \\(x=1\\) thì \\(x+1 > 0\\), nên \\(y(x) = (x-1)^2(x+1)\\) khả vi và \\(y'(1) = 0\\).<br>• Tại \\(x = -1\\): nghiệm đơn \\(x=-1\\) làm đổi dấu biểu thức trong giá trị tuyệt đối, với \\(y'_+(-1) = 4 \\ne y'_-(-1) = -4\\), nên không khả vi tại \\(x = -1\\)."
  },
  {
    "id": "C2_TL14",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1c",
    "question": "Cho hàm số \\(y(x) = |(x+1)^2(x+2)^3|\\). Khẳng định nào sau đây đúng về tập hợp các điểm khả vi của hàm số?",
    "options": [
      "Hàm số khả vi tại cả \\(x = -1\\) và \\(x = -2\\).",
      "Hàm số khả vi tại \\(x = -1\\) nhưng không khả vi tại \\(x = -2\\).",
      "Hàm số khả vi tại \\(x = -2\\) nhưng không khả vi tại \\(x = -1\\).",
      "Hàm số không khả vi tại cả \\(x = -1\\) và \\(x = -2\\)."
    ],
    "correct": 0,
    "explanation": "Tại \\(x = -1\\) (bội 2) và \\(x = -2\\) (bội 3), số mũ đều lớn hơn \\(1\\):<br>• \\(\\lim_{x\\to -1}\\frac{y(x)-0}{x+1} = \\lim_{x\\to -1}\\pm(x+1)|(x+2)^3| = 0\\).<br>• \\(\\lim_{x\\to -2}\\frac{y(x)-0}{x+2} = \\lim_{x\\to -2}\\pm(x+2)^2(x+1)^2 = 0\\).<br>Vậy hàm số khả vi tại mọi \\(x\\in\\mathbb{R}\\)."
  },
  {
    "id": "C2_TL15",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1d",
    "question": "Cho hàm số \\(f(x) = \\begin{cases} x(x+1)^2, & x \\ge 0 \\\\ -x(x+1)^2, & x < 0 \\end{cases}\\). Tính đạo hàm một phía tại \\(x = 0\\).",
    "options": [
      "\\(f'_+(0) = 1;\\; f'_-(0) = 1\\).",
      "\\(f'_+(0) = 1;\\; f'_-(0) = -1\\).",
      "\\(f'_+(0) = 0;\\; f'_-(0) = 0\\).",
      "\\(f'_+(0) = -1;\\; f'_-(0) = 1\\)."
    ],
    "correct": 1,
    "explanation": "Với \\(x > 0\\): \\(\\frac{f(x)-f(0)}{x} = (x+1)^2 \\to 1 \\Rightarrow f'_+(0) = 1\\).<br>Với \\(x < 0\\): \\(\\frac{f(x)-f(0)}{x} = -(x+1)^2 \\to -1 \\Rightarrow f'_-(0) = -1\\).<br>Vì \\(f'_+(0) \\ne f'_-(0)\\) nên hàm không có đạo hàm tại \\(x = 0\\)."
  },
  {
    "id": "C2_TL16",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1e",
    "question": "Xét tính khả vi tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} e^x, & x < 0 \\\\ 1+x, & x \\ge 0 \\end{cases}\\).",
    "options": [
      "Hàm số không liên tục tại \\(x = 0\\).",
      "Hàm số liên tục nhưng không khả vi tại \\(x = 0\\).",
      "Hàm số khả vi tại \\(x = 0\\) và \\(f'(0) = 0\\).",
      "Hàm số khả vi tại \\(x = 0\\) và \\(f'(0) = 1\\)."
    ],
    "correct": 3,
    "explanation": "• Liên tục tại \\(x = 0\\): \\(\\lim_{x\\to 0^-} e^x = 1 = f(0)\\).<br>• \\(f'_-(0) = \\left.e^x\\right|_{x=0} = 1\\) và \\(f'_+(0) = \\left.(1+x)'\\right|_{x=0} = 1\\).<br>Vì \\(f'_-(0) = f'_+(0) = 1\\) nên hàm khả vi tại \\(x = 0\\) với \\(f'(0) = 1\\)."
  },
  {
    "id": "C2_TL17",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1f",
    "question": "Xét tính khả vi tại \\(x = 2\\) của hàm số \\(f(x) = \\begin{cases} x^2-2x, & x < 2 \\\\ 2x-4, & x \\ge 2 \\end{cases}\\).",
    "options": [
      "Hàm số khả vi tại \\(x = 2\\) và \\(f'(2) = 2\\).",
      "Hàm số khả vi tại \\(x = 2\\) và \\(f'(2) = 0\\).",
      "Hàm số liên tục nhưng không khả vi tại \\(x = 2\\).",
      "Hàm số gián đoạn tại \\(x = 2\\)."
    ],
    "correct": 0,
    "explanation": "• \\(\\lim_{x\\to 2^-}(x^2-2x) = 0 = f(2)\\) nên liên tục tại \\(x = 2\\).<br>• \\(f'_-(2) = \\left.(2x-2)\\right|_{x=2} = 2\\) và \\(f'_+(2) = 2\\). Vậy hàm khả vi tại \\(x=2\\) với \\(f'(2) = 2\\)."
  },
  {
    "id": "C2_TL18",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1g",
    "question": "Xét tính khả vi tại \\(x = 2\\) của hàm số \\(f(x) = \\begin{cases} x^2+1, & x \\le 2 \\\\ 9-2x, & x > 2 \\end{cases}\\).",
    "options": [
      "Hàm số không liên tục tại \\(x = 2\\).",
      "Hàm số liên tục tại \\(x = 2\\) nhưng không khả vi tại \\(x = 2\\).",
      "Hàm số khả vi tại \\(x = 2\\) với \\(f'(2) = 4\\).",
      "Hàm số khả vi tại \\(x = 2\\) với \\(f'(2) = -2\\)."
    ],
    "correct": 1,
    "explanation": "• \\(\\lim_{x\\to 2^+}(9-2x) = 5 = f(2)\\) nên liên tục tại \\(x = 2\\).<br>• \\(f'_-(2) = \\left.(2x)\\right|_{x=2} = 4 \\ne f'_+(2) = -2\\), nên hàm không khả vi tại \\(x = 2\\)."
  },
  {
    "id": "C2_TL19",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1h",
    "question": "Tính đạo hàm một phía tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} 2x^2+3x, & x \\le 0 \\\\ \\ln(1+x)-x, & x > 0 \\end{cases}\\).",
    "options": [
      "\\(f'_-(0) = 3;\\; f'_+(0) = 1\\).",
      "\\(f'_-(0) = 0;\\; f'_+(0) = 0\\).",
      "\\(f'_-(0) = 3;\\; f'_+(0) = 0\\).",
      "\\(f'_-(0) = 3;\\; f'_+(0) = -1\\)."
    ],
    "correct": 2,
    "explanation": "• \\(f'_-(0) = \\left.(4x+3)\\right|_{x=0} = 3\\).<br>• \\(f'_+(0) = \\left.\\left(\\frac{1}{1+x}-1\\right)\\right|_{x=0} = 0\\).<br>Do \\(3 \\ne 0\\), hàm số không khả vi tại \\(x = 0\\)."
  },
  {
    "id": "C2_TL20",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1i",
    "question": "Tính đạo hàm một phía tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} 2^x-1, & x \\le 0 \\\\ \\ln(1+x), & x > 0 \\end{cases}\\).",
    "options": [
      "\\(f'_-(0) = 1;\\; f'_+(0) = 1\\).",
      "\\(f'_-(0) = \\ln 2;\\; f'_+(0) = \\frac{1}{2}\\).",
      "\\(f'_-(0) = 2;\\; f'_+(0) = 1\\).",
      "\\(f'_-(0) = \\ln 2;\\; f'_+(0) = 1\\)."
    ],
    "correct": 3,
    "explanation": "• \\(f'_-(0) = \\left.(2^x\\ln 2)\\right|_{x=0} = \\ln 2\\).<br>• \\(f'_+(0) = \\left.\\frac{1}{1+x}\\right|_{x=0} = 1\\).<br>Vì \\(\\ln 2 \\ne 1\\) nên hàm không khả vi tại \\(x = 0\\)."
  },
  {
    "id": "C2_TL21",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1j",
    "question": "Tính đạo hàm một phía tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} \\arctan x - x, & x < 0 \\\\ x^2+2x, & x \\ge 0 \\end{cases}\\).",
    "options": [
      "\\(f'_-(0) = 0;\\; f'_+(0) = 2\\).",
      "\\(f'_-(0) = 1;\\; f'_+(0) = 2\\).",
      "\\(f'_-(0) = 0;\\; f'_+(0) = 0\\).",
      "\\(f'_-(0) = -1;\\; f'_+(0) = 2\\)."
    ],
    "correct": 0,
    "explanation": "• \\(f'_-(0) = \\left.\\left(\\frac{1}{1+x^2}-1\\right)\\right|_{x=0} = 0\\).<br>• \\(f'_+(0) = \\left.(2x+2)\\right|_{x=0} = 2\\).<br>Vì \\(0 \\ne 2\\) nên hàm không khả vi tại \\(x = 0\\)."
  },
  {
    "id": "C2_TL22",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.1k",
    "question": "Xét tính khả vi tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} \\arctan x, & x \\ge 0 \\\\ x^2+x, & x < 0 \\end{cases}\\).",
    "options": [
      "Hàm số không khả vi tại \\(x = 0\\).",
      "Hàm số khả vi tại \\(x = 0\\) và \\(f'(0) = 1\\).",
      "Hàm số khả vi tại \\(x = 0\\) và \\(f'(0) = 0\\).",
      "Hàm số gián đoạn tại \\(x = 0\\)."
    ],
    "correct": 1,
    "explanation": "• Liên tục tại \\(x = 0\\): \\(\\lim_{x\\to 0^-}(x^2+x) = 0 = f(0)\\).<br>• \\(f'_+(0) = \\left.\\frac{1}{1+x^2}\\right|_{x=0} = 1\\) và \\(f'_-(0) = \\left.(2x+1)\\right|_{x=0} = 1\\).<br>Do đó hàm khả vi tại \\(x = 0\\) với \\(f'(0) = 1\\)."
  },
  {
    "id": "C2_TL23",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.4b",
    "question": "Tính \\(y'_x\\) và \\(y''_{xx}\\) của hàm số tham số \\(\\begin{cases} x = a\\cos^3 t \\\\ y = a\\sin^3 t \\end{cases}\\) (\\(a > 0, t \\in (0; \\pi/2)\\)).",
    "options": [
      "\\(y'_x = \\tan t;\\; y''_{xx} = \\frac{1}{3a\\cos^4 t\\sin t}\\).",
      "\\(y'_x = -\\cot t;\\; y''_{xx} = \\frac{1}{3a\\sin^4 t\\cos t}\\).",
      "\\(y'_x = -\\tan t;\\; y''_{xx} = \\frac{1}{3a\\cos^4 t\\sin t}\\).",
      "\\(y'_x = -\\tan t;\\; y''_{xx} = -\\frac{1}{3a\\cos^4 t\\sin t}\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(x'_t = -3a\\cos^2 t\\sin t,\\; y'_t = 3a\\sin^2 t\\cos t \\Rightarrow y'_x = \\frac{y'_t}{x'_t} = -\\tan t\\).<br>Đạo hàm cấp 2: \\(y''_{xx} = \\frac{(y'_x)'_t}{x'_t} = \\frac{-1/\\cos^2 t}{-3a\\cos^2 t\\sin t} = \\frac{1}{3a\\cos^4 t\\sin t}\\)."
  },
  {
    "id": "C2_TL24",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.4c",
    "question": "Tính \\(y'_x\\) và \\(y''_{xx}\\) của đường Xicloit \\(\\begin{cases} x = a(t-\\sin t) \\\\ y = a(1-\\cos t) \\end{cases}\\) (\\(a > 0, t\\in(0; 2\\pi)\\)).",
    "options": [
      "\\(y'_x = \\cot\\frac{t}{2};\\; y''_{xx} = -\\frac{1}{4a\\sin^4\\frac{t}{2}}\\).",
      "\\(y'_x = \\tan\\frac{t}{2};\\; y''_{xx} = -\\frac{1}{4a\\sin^4\\frac{t}{2}}\\).",
      "\\(y'_x = \\cot\\frac{t}{2};\\; y''_{xx} = \\frac{1}{4a\\sin^4\\frac{t}{2}}\\).",
      "\\(y'_x = -\\cot\\frac{t}{2};\\; y''_{xx} = -\\frac{1}{4a\\cos^4\\frac{t}{2}}\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(y'_x = \\frac{a\\sin t}{a(1-\\cos t)} = \\frac{2\\sin\\frac{t}{2}\\cos\\frac{t}{2}}{2\\sin^2\\frac{t}{2}} = \\cot\\frac{t}{2}\\).<br>\\(y''_{xx} = \\frac{(y'_x)'_t}{x'_t} = \\frac{-\\frac{1}{2\\sin^2(t/2)}}{2a\\sin^2(t/2)} = -\\frac{1}{4a\\sin^4\\frac{t}{2}}\\)."
  },
  {
    "id": "C2_TL25",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 1.4d",
    "question": "Tính giá trị \\(y'_x\\) tại \\(t = 0\\) của hàm số tham số \\(\\begin{cases} x = 2e^t\\cos t \\\\ y = 3e^t\\sin t \\end{cases}\\).",
    "options": [
      "\\(\\frac{2}{3}\\).",
      "\\(-\\frac{3}{2}\\).",
      "\\(0\\).",
      "\\(\\frac{3}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(x'_t = 2e^t(\\cos t-\\sin t) \\Rightarrow x'_t(0) = 2\\); \\(y'_t = 3e^t(\\sin t+\\cos t) \\Rightarrow y'_t(0) = 3\\).<br>Vậy \\(y'_x(0) = \\frac{y'_t(0)}{x'_t(0)} = \\frac{3}{2}\\)."
  },
  {
    "id": "C2_TL26",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 2.1",
    "question": "Xét tính khả vi của hàm số \\(y = (x+2)|x-1|\\) tại \\(x = 1\\).",
    "options": [
      "Hàm số liên tục tại \\(x = 1\\) nhưng không khả vi tại \\(x = 1\\).",
      "Hàm số khả vi tại \\(x = 1\\) với \\(y'(1) = 3\\).",
      "Hàm số khả vi tại \\(x = 1\\) với \\(y'(1) = 0\\).",
      "Hàm số không liên tục tại \\(x = 1\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(\\frac{y(x)-y(1)}{x-1} = (x+2)\\frac{|x-1|}{x-1}\\).<br>• Khi \\(x\\to 1^+\\): giới hạn là \\(3\\).<br>• Khi \\(x\\to 1^-\\): giới hạn là \\(-3\\).<br>Hai đạo hàm một phía khác nhau nên không khả vi tại \\(x = 1\\)."
  },
  {
    "id": "C2_TL27",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 2.2",
    "question": "Xét tính khả vi tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} 1-\\cos x, & x \\le 0 \\\\ \\ln(1+x), & x > 0 \\end{cases}\\).",
    "options": [
      "Hàm số khả vi tại \\(x = 0\\) với \\(f'(0) = 0\\).",
      "Hàm số liên tục tại \\(x = 0\\) nhưng không khả vi tại \\(x = 0\\).",
      "Hàm số khả vi tại \\(x = 0\\) với \\(f'(0) = 1\\).",
      "Hàm số không liên tục tại \\(x = 0\\)."
    ],
    "correct": 1,
    "explanation": "• \\(\\lim_{x\\to 0^+}\\ln(1+x) = 0 = f(0)\\) nên liên tục tại \\(x = 0\\).<br>• \\(f'_-(0) = \\left.\\sin x\\right|_{x=0} = 0\\), còn \\(f'_+(0) = \\left.\\frac{1}{1+x}\\right|_{x=0} = 1\\). Vậy không khả vi tại \\(x = 0\\)."
  },
  {
    "id": "C2_TL28",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 2.3",
    "question": "Xét tính khả vi tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} x^2, & x \\le 0 \\\\ \\ln(1+x)-x, & x > 0 \\end{cases}\\).",
    "options": [
      "Hàm số không khả vi tại \\(x = 0\\).",
      "Hàm số khả vi tại \\(x = 0\\) với \\(f'(0) = 1\\).",
      "Hàm số khả vi tại \\(x = 0\\) với \\(f'(0) = 0\\).",
      "Hàm số gián đoạn tại \\(x = 0\\)."
    ],
    "correct": 2,
    "explanation": "• Liên tục tại \\(x = 0\\) vì \\(\\lim_{x\\to 0^+}(\\ln(1+x)-x) = 0 = f(0)\\).<br>• \\(f'_-(0) = \\left.2x\\right|_{x=0} = 0\\) và \\(f'_+(0) = \\left.\\left(\\frac{1}{1+x}-1\\right)\\right|_{x=0} = 0\\).<br>Vậy hàm khả vi tại \\(x = 0\\) và \\(f'(0) = 0\\)."
  },
  {
    "id": "C2_TL29",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 2.4",
    "question": "Xét tính khả vi tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} \\frac{\\sqrt{x+1}-1}{2}, & x > 0 \\\\ 0, & x \\le 0 \\end{cases}\\).",
    "options": [
      "Hàm số khả vi tại \\(x = 0\\) với \\(f'(0) = \\frac{1}{4}\\).",
      "Hàm số khả vi tại \\(x = 0\\) với \\(f'(0) = 0\\).",
      "Hàm số không liên tục tại \\(x = 0\\).",
      "Hàm số liên tục tại \\(x = 0\\) nhưng không khả vi tại \\(x = 0\\)."
    ],
    "correct": 3,
    "explanation": "• \\(\\lim_{x\\to 0^+} f(x) = 0 = f(0)\\) nên liên tục tại \\(x = 0\\).<br>• \\(f'_-(0) = 0\\), còn \\(f'_+(0) = \\lim_{x\\to 0^+}\\frac{\\sqrt{x+1}-1}{2x} = \\frac{1}{4} \\ne 0\\). Vậy không khả vi tại \\(x = 0\\)."
  },
  {
    "id": "C2_TL30",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 2.5",
    "question": "Xét tính khả vi tại \\(x = 1\\) của hàm số \\(f(x) = \\begin{cases} \\frac{x-1}{4}(x+1)^2, & x \\ge 1 \\\\ x-1, & x < 1 \\end{cases}\\).",
    "options": [
      "Hàm số khả vi tại \\(x = 1\\) và \\(f'(1) = 1\\).",
      "Hàm số không khả vi tại \\(x = 1\\).",
      "Hàm số khả vi tại \\(x = 1\\) và \\(f'(1) = 0\\).",
      "Hàm số gián đoạn tại \\(x = 1\\)."
    ],
    "correct": 0,
    "explanation": "• \\(\\lim_{x\\to 1^-}(x-1) = 0 = f(1)\\) nên liên tục tại \\(x = 1\\).<br>• \\(f'_-(1) = 1\\); với \\(x > 1\\), \\(f'_+(1) = \\lim_{x\\to 1^+}\\frac{(x+1)^2}{4} = 1\\).<br>Vậy hàm số khả vi tại \\(x = 1\\) và \\(f'(1) = 1\\)."
  },
  {
    "id": "C2_TL31",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 3.1a",
    "question": "Tính đạo hàm cấp \\(n\\) (\\(n\\ge 1\\)) của hàm số \\(f(x) = \\frac{x-1}{x^2+5x+6}\\).",
    "options": [
      "\\(f^{(n)}(x) = (-1)^n n!\\left[\\frac{3}{(x+2)^{n+1}} - \\frac{4}{(x+3)^{n+1}}\\right]\\).",
      "\\(f^{(n)}(x) = (-1)^n n!\\left[\\frac{4}{(x+3)^{n+1}} - \\frac{3}{(x+2)^{n+1}}\\right]\\).",
      "\\(f^{(n)}(x) = (-1)^{n-1}(n-1)!\\left[\\frac{4}{(x+3)^n} - \\frac{3}{(x+2)^n}\\right]\\).",
      "\\(f^{(n)}(x) = n!\\left[\\frac{4}{(x+3)^{n+1}} - \\frac{3}{(x+2)^{n+1}}\\right]\\)."
    ],
    "correct": 1,
    "explanation": "Phân tích hữu tỷ: \\(\\frac{x-1}{(x+2)(x+3)} = \\frac{-3}{x+2} + \\frac{4}{x+3}\\).<br>Áp dụng công thức \\(\\left(\\frac{1}{x+a}\\right)^{(n)} = \\frac{(-1)^n n!}{(x+a)^{n+1}}\\), ta được:<br>\\(f^{(n)}(x) = (-1)^n n!\\left[\\frac{4}{(x+3)^{n+1}} - \\frac{3}{(x+2)^{n+1}}\\right]\\)."
  },
  {
    "id": "C2_TL32",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 3.1b",
    "question": "Tính đạo hàm cấp \\(n\\) (\\(n\\ge 1\\)) của hàm số \\(f(x) = \\frac{12x+7}{6x^2+7x+2}\\).",
    "options": [
      "\\(f^{(n)}(x) = (-1)^n n!\\left[\\frac{2^n}{(2x+1)^{n+1}} + \\frac{3^n}{(3x+2)^{n+1}}\\right]\\).",
      "\\(f^{(n)}(x) = (-1)^{n-1} n!\\left[\\frac{2^{n+1}}{(2x+1)^{n+1}} + \\frac{3^{n+1}}{(3x+2)^{n+1}}\\right]\\).",
      "\\(f^{(n)}(x) = (-1)^n n!\\left[\\frac{2^{n+1}}{(2x+1)^{n+1}} + \\frac{3^{n+1}}{(3x+2)^{n+1}}\\right]\\).",
      "\\(f^{(n)}(x) = (-1)^n (n-1)!\\left[\\frac{2^{n+1}}{(2x+1)^{n+1}} + \\frac{3^{n+1}}{(3x+2)^{n+1}}\\right]\\)."
    ],
    "correct": 2,
    "explanation": "Tách thành phân thức đơn giản: \\(\\frac{12x+7}{(2x+1)(3x+2)} = \\frac{2}{2x+1} + \\frac{3}{3x+2}\\).<br>Dùng \\(\\left(\\frac{1}{ax+b}\\right)^{(n)} = \\frac{(-1)^n a^n n!}{(ax+b)^{n+1}}\\), suy ra:<br>\\(f^{(n)}(x) = (-1)^n n!\\left[\\frac{2\\cdot 2^n}{(2x+1)^{n+1}} + \\frac{3\\cdot 3^n}{(3x+2)^{n+1}}\\right] = (-1)^n n!\\left[\\frac{2^{n+1}}{(2x+1)^{n+1}} + \\frac{3^{n+1}}{(3x+2)^{n+1}}\\right]\\)."
  },
  {
    "id": "C2_TL33",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 3.1c",
    "question": "Tính đạo hàm cấp \\(n\\) (\\(n\\ge 1\\)) của hàm số \\(f(x) = \\frac{1+x}{1-x}\\).",
    "options": [
      "\\(f^{(n)}(x) = \\frac{2\\cdot n!}{(1-x)^{n+1}}\\).",
      "\\(f^{(n)}(x) = \\frac{(-1)^n 2\\cdot n!}{(1-x)^{n+1}}\\).",
      "\\(f^{(n)}(x) = \\frac{n!}{(1-x)^{n+1}}\\).",
      "\\(f^{(n)}(x) = \\frac{2\\cdot (n-1)!}{(1-x)^n}\\)."
    ],
    "correct": 0,
    "explanation": "Viết lại \\(f(x) = \\frac{2-(1-x)}{1-x} = -1 + \\frac{2}{1-x}\\).<br>Với \\(n\\ge 1\\), \\(\\left(\\frac{1}{1-x}\\right)^{(n)} = \\frac{n!}{(1-x)^{n+1}}\\) (vì \\((-1)^n(-1)^n = 1\\)), nên \\(f^{(n)}(x) = \\frac{2\\cdot n!}{(1-x)^{n+1}}\\)."
  },
  {
    "id": "C2_TL34",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 3.1d",
    "question": "Tính đạo hàm cấp \\(n\\) (\\(n\\ge 1\\)) của hàm số \\(f(x) = \\ln\\sqrt[3]{1-4x}\\).",
    "options": [
      "\\(f^{(n)}(x) = \\frac{(-1)^{n-1}4^n(n-1)!}{3(1-4x)^n}\\).",
      "\\(f^{(n)}(x) = -\\frac{4^n(n-1)!}{3(1-4x)^n}\\).",
      "\\(f^{(n)}(x) = -\\frac{4^n n!}{3(1-4x)^n}\\).",
      "\\(f^{(n)}(x) = -\\frac{4^n(n-1)!}{(1-4x)^n}\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(f(x) = \\frac{1}{3}\\ln(1-4x)\\). Tính các đạo hàm đầu: \\(f'(x) = \\frac{-4}{3(1-4x)}\\), \\(f''(x) = \\frac{-4^2\\cdot 1!}{3(1-4x)^2}\\).<br>Quy nạp được \\(f^{(n)}(x) = -\\frac{4^n(n-1)!}{3(1-4x)^n}\\)."
  },
  {
    "id": "C2_TL35",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 3.1e",
    "question": "Tính đạo hàm cấp \\(n\\) (\\(n\\ge 1\\)) của hàm số \\(f(x) = \\cos^4 x + \\sin^4 x\\).",
    "options": [
      "\\(f^{(n)}(x) = 4^n\\cos\\left(4x + \\frac{n\\pi}{2}\\right)\\).",
      "\\(f^{(n)}(x) = 4^{n-1}\\sin\\left(4x + \\frac{n\\pi}{2}\\right)\\).",
      "\\(f^{(n)}(x) = 4^{n-1}\\cos\\left(4x + \\frac{n\\pi}{2}\\right)\\).",
      "\\(f^{(n)}(x) = 2^{n-1}\\cos\\left(2x + \\frac{n\\pi}{2}\\right)\\)."
    ],
    "correct": 2,
    "explanation": "Hạ bậc: \\(\\cos^4 x + \\sin^4 x = 1 - \\frac{1}{2}\\sin^2 2x = 1 - \\frac{1-\\cos 4x}{4} = \\frac{3}{4} + \\frac{1}{4}\\cos 4x\\).<br>Với \\(n\\ge 1\\), \\(f^{(n)}(x) = \\frac{1}{4}\\cdot 4^n\\cos\\left(4x + \\frac{n\\pi}{2}\\right) = 4^{n-1}\\cos\\left(4x + \\frac{n\\pi}{2}\\right)\\)."
  },
  {
    "id": "C2_TL36",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 3.1f",
    "question": "Tính đạo hàm cấp \\(n\\) (\\(n\\ge 1\\)) của hàm số \\(f(x) = e^{2x}(3x+5)\\).",
    "options": [
      "\\(f^{(n)}(x) = 2^{n-1}e^{2x}(6x + 3n + 10)\\).",
      "\\(f^{(n)}(x) = 2^n e^{2x}(3x + 3n + 5)\\).",
      "\\(f^{(n)}(x) = 2^{n-1}e^{2x}(6x + 6n + 10)\\).",
      "\\(f^{(n)}(x) = 2^n e^{2x}(6x + 3n + 5)\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng công thức Leibniz cho tích \\(u = 3x+5\\) và \\(v = e^{2x}\\) (chú ý \\(u'' = 0\\)):<br>\\(f^{(n)}(x) = (3x+5)\\cdot 2^n e^{2x} + n\\cdot 3\\cdot 2^{n-1}e^{2x} = 2^{n-1}e^{2x}(6x + 3n + 10)\\)."
  },
  {
    "id": "C2_TL37",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 3.1g",
    "question": "Tính đạo hàm cấp \\(n\\) (\\(n\\ge 1\\)) của hàm số \\(f(x) = (2x+1)\\sin x\\).",
    "options": [
      "\\(f^{(n)}(x) = (2x+1)\\sin\\left(x+\\frac{n\\pi}{2}\\right) + 2n\\cos\\left(x+\\frac{n\\pi}{2}\\right)\\).",
      "\\(f^{(n)}(x) = (2x+1)\\sin\\left(x+\\frac{n\\pi}{2}\\right) + 2\\sin\\left(x+\\frac{n\\pi}{2}\\right)\\).",
      "\\(f^{(n)}(x) = (2x+1)\\cos\\left(x+\\frac{n\\pi}{2}\\right) - 2n\\sin\\left(x+\\frac{n\\pi}{2}\\right)\\).",
      "\\(f^{(n)}(x) = (2x+1)\\sin\\left(x+\\frac{n\\pi}{2}\\right) - 2n\\cos\\left(x+\\frac{n\\pi}{2}\\right)\\)."
    ],
    "correct": 3,
    "explanation": "Theo công thức Leibniz với \\(u = 2x+1,\\; v = \\sin x\\):<br>\\(f^{(n)}(x) = (2x+1)\\sin\\left(x+\\frac{n\\pi}{2}\\right) + 2n\\sin\\left(x+\\frac{(n-1)\\pi}{2}\\right)\\).<br>Vì \\(\\sin\\left(\\alpha - \\frac{\\pi}{2}\\right) = -\\cos\\alpha\\), suy ra \\(f^{(n)}(x) = (2x+1)\\sin\\left(x+\\frac{n\\pi}{2}\\right) - 2n\\cos\\left(x+\\frac{n\\pi}{2}\\right)\\)."
  },
  {
    "id": "C2_TL38",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.1",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\ln(1+x)-x}{x^2}\\).",
    "options": [
      "\\(\\frac{1}{2}\\).",
      "\\(-\\frac{1}{2}\\).",
      "\\(-1\\).",
      "\\(0\\)."
    ],
    "correct": 1,
    "explanation": "Dạng \\(\\frac{0}{0}\\). Áp dụng L'Hospital: \\(I = \\lim_{x\\to 0}\\frac{\\frac{1}{1+x}-1}{2x} = \\lim_{x\\to 0}\\frac{-x}{2x(1+x)} = -\\frac{1}{2}\\)."
  },
  {
    "id": "C2_TL39",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.2",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{e^x-1-x}{x\\sin x}\\).",
    "options": [
      "\\(1\\).",
      "\\(0\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(-\\frac{1}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Biểu thức có dạng \\(\\frac{0}{0}\\). Áp dụng quy tắc L'Hospital hai lần: \\(I = \\lim_{x\\to 0}\\frac{e^x - 1}{\\sin x + x\\cos x} = \\lim_{x\\to 0}\\frac{e^x}{2\\cos x - x\\sin x} = \\frac{1}{2}\\)."
  },
  {
    "id": "C2_TL40",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.3",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{4\\arctan(1+x)-\\pi}{x}\\).",
    "options": [
      "\\(2\\).",
      "\\(4\\).",
      "\\(1\\).",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(\\frac{0}{0}\\) (vì \\(4\\arctan 1 = \\pi\\)). Áp dụng L'Hospital: \\(I = \\lim_{x\\to 0}\\frac{\\frac{4}{1+(1+x)^2}}{1} = \\frac{4}{1+1} = 2\\)."
  },
  {
    "id": "C2_TL41",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.4",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\arctan x - x}{x^3}\\).",
    "options": [
      "\\(\\frac{1}{3}\\).",
      "\\(-1\\).",
      "\\(-\\frac{1}{6}\\).",
      "\\(-\\frac{1}{3}\\)."
    ],
    "correct": 3,
    "explanation": "Dạng \\(\\frac{0}{0}\\). Áp dụng L'Hospital: \\(I = \\lim_{x\\to 0}\\frac{\\frac{1}{1+x^2}-1}{3x^2} = \\lim_{x\\to 0}\\frac{-x^2}{3x^2(1+x^2)} = -\\frac{1}{3}\\)."
  },
  {
    "id": "C2_TL42",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.5",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{e^{2x}-1-2x}{2x^2}\\).",
    "options": [
      "\\(2\\).",
      "\\(1\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(0\\)."
    ],
    "correct": 1,
    "explanation": "Dạng \\(\\frac{0}{0}\\). Áp dụng L'Hospital 2 lần: \\(I = \\lim_{x\\to 0}\\frac{2e^{2x}-2}{4x} = \\lim_{x\\to 0}\\frac{4e^{2x}}{4} = 1\\)."
  },
  {
    "id": "C2_TL43",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.6",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\sqrt{1+2x}-e^x}{x^2}\\).",
    "options": [
      "\\(-1\\).",
      "\\(-\\frac{1}{2}\\).",
      "\\(0\\).",
      "\\(1\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(\\frac{0}{0}\\). Áp dụng L'Hospital lần 1: \\(\\lim_{x\\to 0}\\frac{\\frac{1}{\\sqrt{1+2x}}-e^x}{2x}\\). Lần 2: \\(\\lim_{x\\to 0}\\frac{-(1+2x)^{-3/2}-e^x}{2} = \\frac{-1-1}{2} = -1\\)."
  },
  {
    "id": "C2_TL44",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.7",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\frac{\\ln^3 x}{x}\\).",
    "options": [
      "\\(1\\).",
      "\\(3\\).",
      "\\(0\\).",
      "\\(+\\infty\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(\\frac{\\infty}{\\infty}\\). Áp dụng L'Hospital liên tiếp: \\(\\lim_{x\\to+\\infty}\\frac{3\\ln^2 x}{x} = \\lim_{x\\to+\\infty}\\frac{6\\ln x}{x} = \\lim_{x\\to+\\infty}\\frac{6}{x} = 0\\)."
  },
  {
    "id": "C2_TL45",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.9",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0^+}(\\sin x)^{\\tan 2x}\\).",
    "options": [
      "\\(0\\).",
      "\\(1\\).",
      "\\(e\\).",
      "\\(\\frac{1}{e}\\)."
    ],
    "correct": 1,
    "explanation": "Dạng \\(0^0\\). Đặt \\(y = (\\sin x)^{\\tan 2x} \\Rightarrow \\ln y = \\frac{\\ln(\\sin x)}{\\cot 2x}\\).<br>Áp dụng L'Hospital: \\(\\lim_{x\\to 0^+}\\frac{\\cot x}{-2/\\sin^2 2x} = \\lim_{x\\to 0^+}\\left(-\\frac{\\sin^2 2x}{2\\tan x}\\right) = \\lim_{x\\to 0^+}(-2x) = 0\\).<br>Vậy \\(I = e^0 = 1\\)."
  },
  {
    "id": "C2_TL46",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.10",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to +\\infty} x(\\pi - 2\\arctan x)\\).",
    "options": [
      "\\(0\\).",
      "\\(1\\).",
      "\\(\\pi\\).",
      "\\(2\\)."
    ],
    "correct": 3,
    "explanation": "Đưa về dạng \\(\\frac{0}{0}\\): \\(I = \\lim_{x\\to +\\infty}\\frac{\\pi - 2\\arctan x}{1/x}\\).<br>Áp dụng L'Hospital: \\(I = \\lim_{x\\to +\\infty}\\frac{-2/(1+x^2)}{-1/x^2} = \\lim_{x\\to +\\infty}\\frac{2x^2}{1+x^2} = 2\\)."
  },
  {
    "id": "C2_TL47",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.11",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{x-\\sin x}{\\sqrt{1+2x}-e^x}\\).",
    "options": [
      "\\(0\\).",
      "\\(-\\frac{1}{6}\\).",
      "\\(\\frac{1}{6}\\).",
      "\\(\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(x - \\sin x \\sim \\frac{x^3}{6}\\) (tử VCB bậc 3) còn \\(\\sqrt{1+2x} - e^x \\sim -x^2\\) (mẫu VCB bậc 2).<br>Áp dụng L'Hospital 2 lần được \\(\\lim_{x\\to 0}\\frac{\\sin x}{-(1+2x)^{-3/2}-e^x} = \\frac{0}{-2} = 0\\)."
  },
  {
    "id": "C2_TL48",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.12",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0^+} x^2\\ln x\\).",
    "options": [
      "\\(-\\infty\\).",
      "\\(-1\\).",
      "\\(0\\).",
      "\\(1\\)."
    ],
    "correct": 2,
    "explanation": "Đưa về dạng \\(\\frac{\\infty}{\\infty}\\): \\(I = \\lim_{x\\to 0^+}\\frac{\\ln x}{x^{-2}} = \\lim_{x\\to 0^+}\\frac{1/x}{-2x^{-3}} = \\lim_{x\\to 0^+}\\left(-\\frac{x^2}{2}\\right) = 0\\)."
  },
  {
    "id": "C2_TL49",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.13",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to +\\infty} x\\left(\\frac{\\pi}{4} - \\arctan\\frac{x}{x+1}\\right)\\).",
    "options": [
      "\\(\\frac{\\pi}{4}\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(1\\).",
      "\\(0\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(t = \\frac{1}{x} \\to 0^+\\): \\(I = \\lim_{t\\to 0^+}\\frac{\\frac{\\pi}{4}-\\arctan\\frac{1}{1+t}}{t}\\).<br>Áp dụng L'Hospital theo \\(t\\): \\(I = \\lim_{t\\to 0^+}\\frac{1}{1+\\left(\\frac{1}{1+t}\\right)^2}\\cdot\\frac{1}{(1+t)^2} = \\frac{1}{1+1} = \\frac{1}{2}\\)."
  },
  {
    "id": "C2_TL50",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.14",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{x^2}{\\sqrt[5]{1+5x}-(1+x)}\\).",
    "options": [
      "\\(-2\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(\\frac{1}{5}\\).",
      "\\(-\\frac{1}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Dạng \\(\\frac{0}{0}\\). Áp dụng L'Hospital lần 1: \\(\\lim_{x\\to 0}\\frac{2x}{(1+5x)^{-4/5}-1}\\).<br>Áp dụng L'Hospital lần 2: \\(\\lim_{x\\to 0}\\frac{2}{-4(1+5x)^{-9/5}} = \\frac{2}{-4} = -\\frac{1}{2}\\)."
  },
  {
    "id": "C2_TL51",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.15",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\frac{x^{2017}}{e^x}\\).",
    "options": [
      "\\(0\\).",
      "\\(+\\infty\\).",
      "\\(1\\).",
      "\\(2017!\\)."
    ],
    "correct": 0,
    "explanation": "Biểu thức có dạng \\(\\frac{\\infty}{\\infty}\\). Áp dụng quy tắc L'Hospital liên tiếp \\(2017\\) lần, đạo hàm tử số thành hằng số \\(2017!\\) còn mẫu vẫn là \\(e^x\\): \\(I = \\lim_{x\\to +\\infty}\\frac{2017!}{e^x} = 0\\)."
  },
  {
    "id": "C2_TL52",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": false,
    "source": "Chương 2 - Tự luận Bài 4.16",
    "question": "Áp dụng quy tắc L'Hospital, tính giới hạn \\(I = \\lim_{x\\to 0}\\left(\\frac{1}{x^2}\\right)^{\\sin x}\\).",
    "options": [
      "\\(0\\).",
      "\\(e\\).",
      "\\(1\\).",
      "\\(+\\infty\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(\\infty^0\\). Lấy logarit tự nhiên: \\(\\ln I = \\lim_{x\\to 0}(-2\\sin x\\ln|x|) = \\lim_{x\\to 0}(-2x\\ln|x|) = 0\\) (vì \\(\\lim_{x\\to 0}\\frac{\\ln|x|}{1/x} = 0\\)).<br>Vậy \\(I = e^0 = 1\\)."
  },
  {
    "id": "C3_01",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 1",
    "question": "Tính \\(I = \\int \\frac{3}{x+a}dx\\).",
    "options": [
      "\\(I = 3|x+a| + C\\).",
      "\\(I = 3\\ln(x+a) + C\\).",
      "\\(I = -3\\ln(x+a) + C\\).",
      "\\(I = 3\\ln|x+a| + C\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng công thức nguyên hàm cơ bản \\(\\int\\frac{du}{u} = \\ln|u| + C\\) (phải có dấu giá trị tuyệt đối vì \\(x+a\\) có thể âm):<br>\\(I = 3\\ln|x+a| + C\\)."
  },
  {
    "id": "C3_02",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 2",
    "question": "Tính \\(I = \\int \\frac{3}{(x+a)^2}dx\\).",
    "options": [
      "\\(I = -\\frac{3}{x+a} + C\\).",
      "\\(I = 3\\ln(x+a) + C\\).",
      "\\(I = \\frac{3}{x+a} + C\\).",
      "\\(I = 3|x+a| + C\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(\\int \\frac{3}{(x+a)^2}dx = 3\\int (x+a)^{-2}d(x+a) = -\\frac{3}{x+a} + C\\)."
  },
  {
    "id": "C3_03",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 3",
    "question": "Tính \\(I = \\int \\frac{dx}{x^2-3x+2}\\).",
    "options": [
      "\\(I = \\ln\\left|\\frac{x-1}{x-2}\\right| + C\\).",
      "\\(I = \\ln\\left|\\frac{x-2}{x-1}\\right| + C\\).",
      "\\(I = \\ln\\left(\\frac{x-1}{x-2}\\right) + C\\).",
      "\\(I = \\ln\\left(\\frac{x-2}{x-1}\\right) + C\\)."
    ],
    "correct": 1,
    "explanation": "Tách phân thức: \\(\\frac{1}{x^2-3x+2} = \\frac{1}{(x-1)(x-2)} = \\frac{1}{x-2} - \\frac{1}{x-1}\\).<br>Do đó \\(I = \\ln|x-2| - \\ln|x-1| + C = \\ln\\left|\\frac{x-2}{x-1}\\right| + C\\)."
  },
  {
    "id": "C3_04",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 4",
    "question": "Tính \\(I = \\int \\sin(3x+1)dx\\).",
    "options": [
      "\\(I = \\frac{\\cos(3x+1)}{3} + C\\).",
      "\\(I = -\\frac{\\cos(3x+1)}{3} + C\\).",
      "\\(I = \\cos(3x+1) + C\\).",
      "\\(I = -\\cos(3x+1) + C\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng công thức \\(\\int \\sin(ax+b)dx = -\\frac{\\cos(ax+b)}{a} + C \\Rightarrow I = -\\frac{\\cos(3x+1)}{3} + C\\)."
  },
  {
    "id": "C3_05",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 5",
    "question": "Tính \\(I = \\int \\cos(5x-2)dx\\).",
    "options": [
      "\\(I = \\frac{\\sin(5x-2)}{5} + C\\).",
      "\\(I = -\\frac{\\sin(5x-2)}{5} + C\\).",
      "\\(I = \\sin(5x-2) + C\\).",
      "\\(I = -\\sin(5x-2) + C\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng công thức \\(\\int \\cos(ax+b)dx = \\frac{\\sin(ax+b)}{a} + C \\Rightarrow I = \\frac{\\sin(5x-2)}{5} + C\\)."
  },
  {
    "id": "C3_06",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 6",
    "question": "Tính \\(I = \\int \\frac{dx}{4x-1}\\).",
    "options": [
      "\\(I = \\frac{\\ln|4x-1|}{4} + C\\).",
      "\\(I = \\frac{\\ln(4x-1)}{4} + C\\).",
      "\\(I = \\ln(4x-2) + C\\).",
      "\\(I = \\ln(4x-1) + C\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng công thức \\(\\int \\frac{dx}{ax+b} = \\frac{\\ln|ax+b|}{a} + C\\) (có dấu giá trị tuyệt đối): \\(I = \\frac{\\ln|4x-1|}{4} + C\\)."
  },
  {
    "id": "C3_07",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 7",
    "question": "Tính \\(I = \\int \\frac{e^3}{e^{2x}}dx\\).",
    "options": [
      "\\(I = \\frac{e^{3-2x}}{2} + C\\).",
      "\\(I = -\\frac{e^{3-2x}}{2} + C\\).",
      "\\(I = e^{3-2x} + C\\).",
      "\\(I = -e^{3-2x} + C\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(I = \\int e^{3-2x}dx = -\\frac{e^{3-2x}}{2} + C\\)."
  },
  {
    "id": "C3_08",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 8",
    "question": "Tính \\(I = \\int (2^x + x^2)dx\\).",
    "options": [
      "\\(I = 2^x + x^3 + C\\).",
      "\\(I = 2^x + \\frac{x^3}{3} + C\\).",
      "\\(I = \\frac{2^x}{\\ln 2} + \\frac{x^3}{3} + C\\).",
      "\\(I = \\frac{2^x}{\\ln 2} + x^3 + C\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(\\int 2^x dx = \\frac{2^x}{\\ln 2}\\) và \\(\\int x^2 dx = \\frac{x^3}{3}\\). Do đó \\(I = \\frac{2^x}{\\ln 2} + \\frac{x^3}{3} + C\\)."
  },
  {
    "id": "C3_09",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 9",
    "question": "Tính \\(I = \\int \\frac{dx}{7x-3}\\).",
    "options": [
      "\\(I = \\frac{\\ln(7x-3)}{7} + C\\).",
      "\\(I = \\ln|7x-3| + C\\).",
      "\\(I = \\ln(7x-3) + C\\).",
      "\\(I = \\frac{\\ln|7x-3|}{7} + C\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng công thức \\(\\int\\frac{dx}{ax+b} = \\frac{\\ln|ax+b|}{a} + C \\Rightarrow I = \\frac{\\ln|7x-3|}{7} + C\\)."
  },
  {
    "id": "C3_10",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 10",
    "question": "Tính \\(I = \\int 5^{3x+1}dx\\).",
    "options": [
      "\\(I = 5^{3x+1} + C\\).",
      "\\(I = \\frac{5^{3x+1}}{3\\ln 5} + C\\).",
      "\\(I = 5^{3x} + C\\).",
      "\\(I = \\frac{5^{3x+1}}{3} + C\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(\\int 5^{3x+1}dx = \\frac{1}{3}\\int 5^{3x+1}d(3x+1) = \\frac{5^{3x+1}}{3\\ln 5} + C\\)."
  },
  {
    "id": "C3_11",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 11",
    "question": "Tính \\(I = \\int \\sin x\\cos x dx\\).",
    "options": [
      "\\(I = -\\frac{\\cos 2x}{4} + C\\).",
      "\\(I = \\frac{\\cos 2x}{4} + C\\).",
      "\\(I = \\frac{\\sin 2x}{4} + C\\).",
      "\\(I = -\\frac{\\sin 2x}{2} + C\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(\\sin x\\cos x = \\frac{1}{2}\\sin 2x \\Rightarrow I = \\frac{1}{2}\\int \\sin 2x dx = -\\frac{\\cos 2x}{4} + C\\)."
  },
  {
    "id": "C3_12",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 12",
    "question": "Tính \\(I = \\int \\sqrt{9^x + 9^{-x} + 2}dx\\).",
    "options": [
      "\\(I = 3^x - 3^{-x} + C\\).",
      "\\(I = 3^x + 3^{-x} + C\\).",
      "\\(I = \\frac{3^x - 3^{-x}}{\\ln 3} + C\\).",
      "\\(I = \\frac{3^x}{\\ln 3} + C\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(9^x + 9^{-x} + 2 = (3^x + 3^{-x})^2 \\Rightarrow \\sqrt{9^x+9^{-x}+2} = 3^x + 3^{-x}\\).<br>Vậy \\(I = \\int (3^x + 3^{-x})dx = \\frac{3^x - 3^{-x}}{\\ln 3} + C\\)."
  },
  {
    "id": "C3_13",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 13",
    "question": "Tính \\(I = \\int \\frac{dx}{x^2+x-2}\\).",
    "options": [
      "\\(I = \\frac{1}{3}\\ln\\left|\\frac{x-1}{x+2}\\right| + C\\).",
      "\\(I = \\ln\\left|\\frac{x-1}{x+2}\\right| + C\\).",
      "\\(I = \\ln\\frac{x-1}{x+2} + C\\).",
      "\\(I = \\ln\\frac{x+2}{x-1} + C\\)."
    ],
    "correct": 0,
    "explanation": "Tách phân thức: \\(\\frac{1}{x^2+x-2} = \\frac{1}{(x-1)(x+2)} = \\frac{1}{3}\\left(\\frac{1}{x-1} - \\frac{1}{x+2}\\right)\\).<br>Do đó \\(I = \\frac{1}{3}\\ln\\left|\\frac{x-1}{x+2}\\right| + C\\)."
  },
  {
    "id": "C3_14",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 14",
    "question": "Tính \\(I = \\int \\frac{dx}{x^2-x-6}\\).",
    "options": [
      "\\(I = \\frac{1}{5}\\ln\\left|\\frac{x-3}{x+2}\\right| + C\\).",
      "\\(I = \\ln\\left|\\frac{x-3}{x+2}\\right| + C\\).",
      "\\(I = \\ln\\frac{x-3}{x+2} + C\\).",
      "\\(I = \\ln\\frac{x+2}{x-3} + C\\)."
    ],
    "correct": 0,
    "explanation": "Tách phân thức: \\(\\frac{1}{x^2-x-6} = \\frac{1}{(x-3)(x+2)} = \\frac{1}{5}\\left(\\frac{1}{x-3} - \\frac{1}{x+2}\\right) \\Rightarrow I = \\frac{1}{5}\\ln\\left|\\frac{x-3}{x+2}\\right| + C\\)."
  },
  {
    "id": "C3_15",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 15",
    "question": "Tính \\(I = \\int \\frac{7^2}{7^{5x}}dx\\).",
    "options": [
      "\\(I = \\frac{7^{2-5x}}{\\ln 7} + C\\).",
      "\\(I = -\\frac{7^{2-5x}}{5\\ln 7} + C\\).",
      "\\(I = 7^{5x} + C\\).",
      "\\(I = \\frac{7^{1-5x}}{\\ln 7} + C\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(I = \\int 7^{2-5x}dx = -\\frac{7^{2-5x}}{5\\ln 7} + C\\)."
  },
  {
    "id": "C3_16",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 16",
    "question": "Tính \\(I = \\int \\frac{2e^x}{\\sqrt{2+2e^x+e^{2x}}}dx\\).",
    "options": [
      "\\(I = 2\\ln\\left(e^x+1+\\sqrt{2+2e^x+e^{2x}}\\right) + C\\).",
      "\\(I = \\ln\\left(e^x+1+\\sqrt{2+2e^x+e^{2x}}\\right) + C\\).",
      "\\(I = 2\\arcsin(e^x+1) + C\\).",
      "\\(I = 2\\arctan(e^x+1) + C\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(t = e^x + 1 \\Rightarrow dt = e^x dx\\) và \\(2+2e^x+e^{2x} = t^2 + 1\\).<br>Khi đó \\(I = 2\\int\\frac{dt}{\\sqrt{t^2+1}} = 2\\ln\\left(t + \\sqrt{t^2+1}\\right) + C = 2\\ln\\left(e^x+1+\\sqrt{2+2e^x+e^{2x}}\\right) + C\\)."
  },
  {
    "id": "C3_17",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 17",
    "question": "Tính \\(I = \\int \\frac{\\ln x}{x^3}dx\\).",
    "options": [
      "\\(I = -\\frac{2\\ln x - 1}{4x^2} + C\\).",
      "\\(I = -\\frac{2\\ln x + 1}{x^2} + C\\).",
      "\\(I = \\frac{2\\ln x + 1}{4x^2} + C\\).",
      "\\(I = -\\frac{2\\ln x + 1}{4x^2} + C\\)."
    ],
    "correct": 3,
    "explanation": "Tích phân từng phần: Đặt \\(u = \\ln x, dv = x^{-3}dx \\Rightarrow du = \\frac{dx}{x}, v = -\\frac{1}{2x^2}\\).<br>\\(I = -\\frac{\\ln x}{2x^2} + \\int \\frac{dx}{2x^3} = -\\frac{\\ln x}{2x^2} - \\frac{1}{4x^2} + C = -\\frac{2\\ln x + 1}{4x^2} + C\\)."
  },
  {
    "id": "C3_18",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 18",
    "question": "Tính \\(I = \\int \\sin x\\cos x e^{\\sin x}dx\\).",
    "options": [
      "\\(I = (\\sin x + 1)e^{\\sin x} + C\\).",
      "\\(I = \\sin x e^{\\sin x} + C\\).",
      "\\(I = \\frac{\\sin 2x e^{\\sin x}}{2} + C\\).",
      "\\(I = (\\sin x - 1)e^{\\sin x} + C\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(t = \\sin x \\Rightarrow dt = \\cos x dx\\). Tích phân trở thành \\(\\int t e^t dt = (t-1)e^t + C = (\\sin x - 1)e^{\\sin x} + C\\)."
  },
  {
    "id": "C3_19",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 19",
    "question": "Tính \\(I = \\int \\frac{dx}{\\sqrt{x}(x+1)}\\).",
    "options": [
      "\\(I = \\arctan\\sqrt{x} + C\\).",
      "\\(I = 2\\arctan\\sqrt{x} + C\\).",
      "\\(I = \\arcsin\\sqrt{x} + C\\).",
      "\\(I = \\ln\\sqrt{x} + C\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(t = \\sqrt{x} \\Rightarrow dx = 2t dt\\). Khi đó \\(I = \\int\\frac{2t dt}{t(t^2+1)} = 2\\int\\frac{dt}{t^2+1} = 2\\arctan\\sqrt{x} + C\\)."
  },
  {
    "id": "C3_20",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 20",
    "question": "Tính \\(I = \\int \\frac{\\sin x dx}{\\sqrt{\\cos^2 x + 4}}\\).",
    "options": [
      "\\(I = \\ln\\left(\\cos x + 4 + \\sqrt{\\cos^2 x + 4}\\right) + C\\).",
      "\\(I = \\ln\\left(\\cos x + 2 + \\sqrt{\\cos^2 x + 4}\\right) + C\\).",
      "\\(I = -\\ln\\left(\\cos x + \\sqrt{\\cos^2 x + 4}\\right) + C\\).",
      "\\(I = \\frac{1}{\\ln(\\cos^2 x + 4)} + C\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(t = \\cos x \\Rightarrow dt = -\\sin x dx\\). Khi đó \\(I = -\\int\\frac{dt}{\\sqrt{t^2+4}} = -\\ln\\left(\\cos x + \\sqrt{\\cos^2 x + 4}\\right) + C\\)."
  },
  {
    "id": "C3_21",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 21",
    "question": "Tính tích phân suy rộng \\(I = \\int_{\\sqrt{2}}^{+\\infty} \\frac{dx}{x\\sqrt{x^2-1}}\\).",
    "options": [
      "\\(I = \\pi\\).",
      "\\(I = \\frac{\\pi}{4}\\).",
      "\\(I = \\frac{1}{4}\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(t = \\sqrt{x^2-1} \\Rightarrow x^2 = t^2 + 1 \\Rightarrow x dx = t dt\\).<br>Đổi cận: \\(x = \\sqrt{2} \\Rightarrow t = 1\\); \\(x \\to +\\infty \\Rightarrow t \\to +\\infty\\).<br>\\(I = \\int_1^{+\\infty}\\frac{dt}{t^2+1} = \\left.\\arctan t\\right|_1^{+\\infty} = \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}\\)."
  },
  {
    "id": "C3_22",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 22",
    "question": "Tính tích phân suy rộng \\(I = \\int_{-\\infty}^{+\\infty} \\frac{dx}{x^2+4x+9}\\).",
    "options": [
      "\\(I = \\frac{\\pi}{2}\\).",
      "\\(I = \\frac{\\pi}{4}\\).",
      "\\(I = \\frac{\\pi}{\\sqrt{5}}\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(x^2+4x+9 = (x+2)^2 + 5\\).<br>\\(I = \\left.\\frac{1}{\\sqrt{5}}\\arctan\\left(\\frac{x+2}{\\sqrt{5}}\\right)\\right|_{-\\infty}^{+\\infty} = \\frac{1}{\\sqrt{5}}\\left[\\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right)\\right] = \\frac{\\pi}{\\sqrt{5}}\\)."
  },
  {
    "id": "C3_23",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 23",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty} \\frac{\\arctan x}{1+x^2}dx\\).",
    "options": [
      "\\(I = \\frac{\\pi^2}{8}\\).",
      "\\(I = \\frac{\\pi^2}{6}\\).",
      "\\(I = \\frac{\\pi^2}{4}\\).",
      "\\(I = \\frac{\\pi^2}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(t = \\arctan x \\Rightarrow dt = \\frac{dx}{1+x^2}\\).<br>\\(I = \\int_0^{\\pi/2} t dt = \\left.\\frac{t^2}{2}\\right|_0^{\\pi/2} = \\frac{\\pi^2}{8}\\)."
  },
  {
    "id": "C3_24",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 24",
    "question": "Tính tích phân suy rộng \\(I = \\int_e^{e^2} \\frac{dx}{x\\sqrt[3]{\\ln x - 1}}\\).",
    "options": [
      "\\(I = \\frac{1}{2}\\).",
      "\\(I = \\frac{3}{2}\\).",
      "\\(I = 2\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(t = \\ln x - 1 \\Rightarrow dt = \\frac{dx}{x}\\). Cận từ \\(0\\) đến \\(1\\):<br>\\(I = \\int_0^1 t^{-1/3}dt = \\left.\\frac{3}{2}t^{2/3}\\right|_0^1 = \\frac{3}{2}\\)."
  },
  {
    "id": "C3_25",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 25",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^2 \\frac{dx}{\\sqrt[3]{(x-1)^2}}\\).",
    "options": [
      "\\(I = 1\\).",
      "\\(I = 3\\).",
      "\\(I = 5\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(I = \\int_1^2 (x-1)^{-2/3}dx = \\left.3(x-1)^{1/3}\\right|_1^2 = 3(1 - 0) = 3\\)."
  },
  {
    "id": "C3_26",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 26",
    "question": "Tính tích phân suy rộng \\(I = \\int_2^4 \\frac{dx}{\\sqrt{6x - x^2 - 8}}\\).",
    "options": [
      "\\(I = \\pi\\).",
      "\\(I = 2\\pi\\).",
      "\\(I = 3\\pi\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(6x - x^2 - 8 = 1 - (x-3)^2\\).<br>Do đó \\(I = \\int_2^4 \\frac{dx}{\\sqrt{1-(x-3)^2}} = \\left.\\arcsin(x-3)\\right|_2^4 = \\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right) = \\pi\\)."
  },
  {
    "id": "C3_27",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 27",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{\\ln 2} \\frac{dx}{\\sqrt{e^x - 1}}\\).",
    "options": [
      "\\(I = \\frac{\\pi}{2}\\).",
      "\\(I = \\frac{\\pi}{3}\\).",
      "\\(I = \\frac{\\pi}{4}\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(t = \\sqrt{e^x-1} \\Rightarrow e^x = t^2 + 1 \\Rightarrow dx = \\frac{2t dt}{t^2+1}\\).<br>Đổi cận: \\(x = 0 \\Rightarrow t = 0\\); \\(x = \\ln 2 \\Rightarrow t = 1\\).<br>\\(I = \\int_0^1 \\frac{2dt}{t^2+1} = \\left.2\\arctan t\\right|_0^1 = 2\\cdot\\frac{\\pi}{4} = \\frac{\\pi}{2}\\)."
  },
  {
    "id": "C3_28",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 28",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^e \\frac{dx}{x(1+\\ln^2 x)}\\).",
    "options": [
      "\\(I = \\frac{\\pi}{2}\\).",
      "\\(I = \\frac{\\pi}{4}\\).",
      "\\(I = \\frac{3\\pi}{4}\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(t = \\ln x \\Rightarrow dt = \\frac{dx}{x}\\). Khi \\(x \\to 0^+ \\Rightarrow t \\to -\\infty\\); khi \\(x = e \\Rightarrow t = 1\\).<br>\\(I = \\int_{-\\infty}^1 \\frac{dt}{1+t^2} = \\left.\\arctan t\\right|_{-\\infty}^1 = \\frac{\\pi}{4} - \\left(-\\frac{\\pi}{2}\\right) = \\frac{3\\pi}{4}\\)."
  },
  {
    "id": "C3_29",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 29",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^1 \\frac{dx}{(2-x)\\sqrt{1-x}}\\).",
    "options": [
      "\\(I = \\pi\\).",
      "\\(I = \\frac{\\pi}{2}\\).",
      "\\(I = \\frac{\\pi}{3}\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(t = \\sqrt{1-x} \\Rightarrow x = 1 - t^2 \\Rightarrow dx = -2t dt\\) và \\(2-x = 1+t^2\\).<br>Cận từ \\(0\\) đến \\(1\\): \\(I = \\int_0^1 \\frac{2dt}{1+t^2} = 2\\cdot\\frac{\\pi}{4} = \\frac{\\pi}{2}\\)."
  },
  {
    "id": "C3_30",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 30",
    "question": "Cho \\(I = \\int_{\\ln 2}^{+\\infty} \\frac{dx}{(x+1)^2 e^x}\\) và \\(J = \\int_2^{+\\infty} \\frac{e^x dx}{\\sqrt{x}}\\).",
    "options": [
      "\\(I\\) hội tụ; \\(J\\) hội tụ.",
      "\\(I\\) hội tụ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) hội tụ."
    ],
    "correct": 1,
    "explanation": "• Với \\(I\\): Khi \\(x \\ge \\ln 2\\), \\(\\frac{1}{(x+1)^2 e^x} < \\frac{1}{(x+1)^2}\\) mà \\(\\int_{\\ln 2}^{+\\infty}\\frac{dx}{(x+1)^2}\\) hội tụ (\\(\\alpha = 2 > 1\\)) \\(\\Rightarrow I\\) hội tụ.<br>• Với \\(J\\): Khi \\(x \\to +\\infty\\), \\(\\frac{e^x}{\\sqrt{x}} \\to +\\infty \\Rightarrow J\\) phân kỳ."
  },
  {
    "id": "C3_31",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": false,
    "source": "Chương 3 - Câu 31",
    "question": "Cho \\(I = \\int_{-1}^0 \\frac{1-\\sin^2 x}{(x+1)^2}dx\\) và \\(J = \\int_{-1}^0 \\frac{1-\\cos 4x}{\\sqrt[3]{(x+1)^4}}dx\\).",
    "options": [
      "\\(I\\) hội tụ; \\(J\\) hội tụ.",
      "\\(I\\) hội tụ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) hội tụ."
    ],
    "correct": 2,
    "explanation": "Điểm kỳ dị của cả hai tích phân là \\(x = -1\\) (tích phân suy rộng loại 2, hội tụ khi bậc mẫu \\(\\alpha < 1\\)):<br>• Tại \\(x = -1\\), tử số của \\(I\\) là \\(1-\\sin^2(-1) = \\cos^2 1 > 0\\) (khác 0), mẫu có bậc \\(\\alpha = 2 \\ge 1 \\Rightarrow I\\) phân kỳ.<br>• Tại \\(x = -1\\), tử số của \\(J\\) là \\(1-\\cos(-4) = 1-\\cos 4 > 0\\) (khác 0), mẫu có bậc \\(\\alpha = \\frac{4}{3} \\ge 1 \\Rightarrow J\\) phân kỳ."
  },
  {
    "id": "C3_32",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 32",
    "question": "Cho \\(I = \\int_2^{+\\infty} \\frac{dx}{x^2 + 2\\sin^2 x}\\) và \\(J = \\int_2^{+\\infty} \\frac{dx}{\\sqrt{x} - \\cos^2 x}\\).",
    "options": [
      "\\(I\\) hội tụ; \\(J\\) hội tụ.",
      "\\(I\\) hội tụ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) hội tụ."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to +\\infty\\) (\\(\\sin^2 x, \\cos^2 x\\) bị chặn trong \\([0;1]\\) nên bỏ qua so với \\(x\\)):<br>• Hàm trong \\(I \\sim \\frac{1}{x^2}\\) (\\(\\alpha = 2 > 1 \\Rightarrow I\\) hội tụ).<br>• Hàm trong \\(J \\sim \\frac{1}{x^{1/2}}\\) (\\(\\alpha = \\frac{1}{2} \\le 1 \\Rightarrow J\\) phân kỳ)."
  },
  {
    "id": "C3_33",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 33",
    "question": "Cho \\(I = \\int_1^{+\\infty} \\frac{1+x^2}{x^3}dx\\) và \\(J = \\int_0^1 \\frac{dx}{e^{\\sqrt[3]{x}} - 1}\\).",
    "options": [
      "\\(I\\) hội tụ; \\(J\\) hội tụ.",
      "\\(I\\) hội tụ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) hội tụ."
    ],
    "correct": 3,
    "explanation": "• Với \\(I\\) (tại \\(+\\infty\\)): \\(\\frac{1+x^2}{x^3} \\sim \\frac{x^2}{x^3} = \\frac{1}{x}\\) (\\(\\alpha = 1 \\le 1 \\Rightarrow I\\) phân kỳ).<br>• Với \\(J\\) (kỳ dị tại \\(x = 0\\)): Khi \\(x \\to 0^+\\), \\(e^{\\sqrt[3]{x}} - 1 \\sim x^{1/3}\\) (\\(\\alpha = \\frac{1}{3} < 1 \\Rightarrow J\\) hội tụ)."
  },
  {
    "id": "C3_34",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 34",
    "question": "Cho \\(I = \\int_1^{+\\infty} \\frac{e^{-x^2}}{x^2}dx\\) và \\(J = \\int_0^1 \\frac{dx}{\\sqrt{x(x+1)}}\\).",
    "options": [
      "\\(I\\) hội tụ; \\(J\\) hội tụ.",
      "\\(I\\) hội tụ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) hội tụ."
    ],
    "correct": 0,
    "explanation": "• Với \\(I\\): Trên \\([1;+\\infty)\\), \\(\\frac{e^{-x^2}}{x^2} < \\frac{1}{x^2}\\) mà \\(\\int_1^{+\\infty}\\frac{dx}{x^2}\\) hội tụ \\(\\Rightarrow I\\) hội tụ.<br>• Với \\(J\\) (kỳ dị tại \\(x = 0\\)): Khi \\(x \\to 0^+\\), \\(\\frac{1}{\\sqrt{x(x+1)}} \\sim \\frac{1}{x^{1/2}}\\) (\\(\\alpha = \\frac{1}{2} < 1 \\Rightarrow J\\) hội tụ)."
  },
  {
    "id": "C3_35",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 35",
    "question": "Cho \\(I = \\int_0^1 \\frac{x^2}{\\sqrt[3]{(1-x^2)^5}}dx\\) và \\(J = \\int_0^{+\\infty} \\sin x dx\\).",
    "options": [
      "\\(I\\) hội tụ; \\(J\\) hội tụ.",
      "\\(I\\) hội tụ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) hội tụ."
    ],
    "correct": 2,
    "explanation": "• Với \\(I\\) (kỳ dị tại \\(x = 1\\)): Khi \\(x \\to 1^-\\), \\(\\frac{x^2}{(1-x)^{5/3}(1+x)^{5/3}} \\sim \\frac{1}{2^{5/3}(1-x)^{5/3}}\\) có \\(\\alpha = \\frac{5}{3} \\ge 1 \\Rightarrow I\\) phân kỳ.<br>• Với \\(J\\): \\(\\lim_{b\\to+\\infty}\\int_0^b \\sin x dx = \\lim_{b\\to+\\infty}(1 - \\cos b)\\) không tồn tại \\(\\Rightarrow J\\) phân kỳ."
  },
  {
    "id": "C3_36",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 36",
    "question": "Cho \\(I = \\int_0^2 \\frac{x^5}{\\sqrt{(4-x^2)^5}}dx\\) và \\(J = \\int_0^{+\\infty} \\frac{1+e^{-x}}{(x^2+2x+3)^2}dx\\).",
    "options": [
      "\\(I\\) hội tụ; \\(J\\) hội tụ.",
      "\\(I\\) hội tụ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) hội tụ."
    ],
    "correct": 3,
    "explanation": "• Với \\(I\\) (kỳ dị tại \\(x = 2\\)): Khi \\(x \\to 2^-\\), \\(\\frac{x^5}{(2-x)^{5/2}(2+x)^{5/2}} \\sim \\frac{1}{(2-x)^{5/2}}\\) có \\(\\alpha = \\frac{5}{2} \\ge 1 \\Rightarrow I\\) phân kỳ.<br>• Với \\(J\\) (tại \\(+\\infty\\)): Khi \\(x \\to +\\infty\\), \\(\\frac{1+e^{-x}}{(x^2+2x+3)^2} \\sim \\frac{1}{x^4}\\) có \\(\\alpha = 4 > 1 \\Rightarrow J\\) hội tụ."
  },
  {
    "id": "C3_37",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 37",
    "question": "Cho \\(I = \\int_1^{+\\infty} \\frac{x}{x^3+1}dx\\) và \\(J = \\int_1^{+\\infty} \\ln\\left(1+\\frac{1}{x^2}\\right)dx\\).",
    "options": [
      "\\(I\\) hội tụ; \\(J\\) hội tụ.",
      "\\(I\\) hội tụ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) hội tụ."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to +\\infty\\):<br>• Hàm trong \\(I \\sim \\frac{x}{x^3} = \\frac{1}{x^2}\\) (\\(\\alpha = 2 > 1 \\Rightarrow I\\) hội tụ).<br>• Hàm trong \\(J = \\ln\\left(1+\\frac{1}{x^2}\\right) \\sim \\frac{1}{x^2}\\) (\\(\\alpha = 2 > 1 \\Rightarrow J\\) hội tụ)."
  },
  {
    "id": "C3_38",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Câu 38",
    "question": "Cho \\(I = \\int_0^1 \\frac{x+1}{\\sqrt{\\sin x}}dx\\) và \\(J = \\int_1^{+\\infty} \\ln\\left(1+\\frac{2x}{x^3+1}\\right)dx\\).",
    "options": [
      "\\(I\\) hội tụ; \\(J\\) hội tụ.",
      "\\(I\\) hội tụ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) phân kỳ.",
      "\\(I\\) phân kỳ; \\(J\\) hội tụ."
    ],
    "correct": 0,
    "explanation": "• Với \\(I\\) (kỳ dị tại \\(x = 0\\)): Khi \\(x \\to 0^+\\), \\(\\frac{x+1}{\\sqrt{\\sin x}} \\sim \\frac{1}{x^{1/2}}\\) có \\(\\alpha = \\frac{1}{2} < 1 \\Rightarrow I\\) hội tụ.<br>• Với \\(J\\) (tại \\(+\\infty\\)): Khi \\(x \\to +\\infty\\), \\(\\ln\\left(1+\\frac{2x}{x^3+1}\\right) \\sim \\frac{2x}{x^3} = \\frac{2}{x^2}\\) có \\(\\alpha = 2 > 1 \\Rightarrow J\\) hội tụ."
  },
  {
    "id": "C3_39",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Câu 39",
    "question": "Tích phân \\(I = \\int_1^{+\\infty} \\frac{x^\\alpha + 2x}{x^3 + x + 1}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha < 2\\).",
      "\\(\\alpha > 2\\).",
      "\\(\\alpha < 3\\).",
      "\\(\\alpha > 3\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to +\\infty\\), bậc của mẫu là \\(3\\), bậc của tử là \\(\\max(\\alpha, 1)\\).<br>Để tích phân suy rộng tại \\(+\\infty\\) hội tụ thì: \\(\\text{Bậc mẫu} - \\text{Bậc tử} > 1 \\Leftrightarrow 3 - \\max(\\alpha, 1) > 1 \\Leftrightarrow \\alpha < 2\\)."
  },
  {
    "id": "C3_40",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Câu 40",
    "question": "Tích phân \\(I = \\int_1^{+\\infty} \\frac{x^2+x+1}{x^\\alpha + x^4}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha \\in \\mathbb{R}\\).",
      "\\(\\alpha > 2\\).",
      "\\(\\alpha < 3\\).",
      "\\(\\alpha > 3\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to +\\infty\\), bậc tử là \\(2\\), bậc mẫu là \\(\\max(\\alpha, 4) \\ge 4\\) với mọi \\(\\alpha \\in \\mathbb{R}\\).<br>Do đó \\(\\text{Bậc mẫu} - \\text{Bậc tử} = \\max(\\alpha, 4) - 2 \\ge 2 > 1\\) luôn đúng với mọi \\(\\alpha \\in \\mathbb{R}\\)."
  },
  {
    "id": "C3_41",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Câu 41",
    "question": "Tích phân \\(I = \\int_1^{+\\infty} \\frac{x^2+x+1}{x^\\alpha + x^3}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha \\in \\mathbb{R}\\).",
      "\\(\\alpha > 3\\).",
      "\\(\\alpha > 2\\).",
      "\\(\\alpha < 3\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to +\\infty\\), bậc tử là \\(2\\), bậc mẫu là \\(\\max(\\alpha, 3)\\).<br>Để tích phân hội tụ: \\(\\max(\\alpha, 3) - 2 > 1 \\Leftrightarrow \\max(\\alpha, 3) > 3 \\Leftrightarrow \\alpha > 3\\)."
  },
  {
    "id": "C3_42",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Câu 42",
    "question": "Tích phân \\(I = \\int_1^{+\\infty} \\frac{a+\\sin x}{\\sqrt{x}}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(a \\ne 0\\).",
      "\\(-\\frac{1}{2} < a < 1\\).",
      "\\(a < 1\\).",
      "\\(a = 0\\)."
    ],
    "correct": 3,
    "explanation": "Tách \\(\\frac{a+\\sin x}{\\sqrt{x}} = \\frac{a}{\\sqrt{x}} + \\frac{\\sin x}{\\sqrt{x}}\\).<br>Tích phân \\(\\int_1^{+\\infty}\\frac{\\sin x}{\\sqrt{x}}dx\\) hội tụ theo tiêu chuẩn Dirichlet. Do đó \\(I\\) hội tụ khi và chỉ khi \\(\\int_1^{+\\infty}\\frac{a}{\\sqrt{x}}dx\\) hội tụ \\(\\Leftrightarrow a = 0\\)."
  },
  {
    "id": "C3_43",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Câu 43",
    "question": "Tích phân \\(I = \\int_1^{+\\infty} \\frac{x\\sin(ax)}{x^3+1}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(a \\in \\mathbb{R}\\).",
      "\\(-\\frac{1}{2} < a < 1\\).",
      "\\(a < 1\\).",
      "\\(a = 0\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(\\left|\\frac{x\\sin(ax)}{x^3+1}\\right| \\le \\frac{x}{x^3+1} \\sim \\frac{1}{x^2}\\) khi \\(x \\to +\\infty\\). Vì \\(\\int_1^{+\\infty}\\frac{dx}{x^2}\\) hội tụ nên \\(I\\) hội tụ tuyệt đối với mọi \\(a \\in \\mathbb{R}\\)."
  },
  {
    "id": "C3_44",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Câu 44",
    "question": "Tích phân \\(I = \\int_{e^3}^{+\\infty} \\frac{dx}{x(\\ln x)^{2a+1}}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(a \\in \\mathbb{R}\\).",
      "\\(-\\frac{1}{2} < a < 1\\).",
      "\\(a > 0\\).",
      "\\(a < 1\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(t = \\ln x \\Rightarrow dt = \\frac{dx}{x}\\). Tích phân trở thành \\(\\int_3^{+\\infty}\\frac{dt}{t^{2a+1}}\\), hội tụ khi và chỉ khi \\(2a + 1 > 1 \\Leftrightarrow a > 0\\)."
  },
  {
    "id": "C3_45",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Câu 45",
    "question": "Tích phân \\(I = \\int_e^{+\\infty} \\frac{\\sqrt{\\ln^{a-1} x}}{x}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(a \\in \\mathbb{R}\\).",
      "\\(-\\frac{1}{4} < a < 1\\).",
      "\\(a < -1\\).",
      "\\(a > -\\frac{1}{4}\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(t = \\ln x \\Rightarrow dt = \\frac{dx}{x}\\). Tích phân trở thành \\(\\int_1^{+\\infty} t^{\\frac{a-1}{2}}dt = \\int_1^{+\\infty}\\frac{dt}{t^{\\frac{1-a}{2}}}\\).<br>Tích phân hội tụ khi và chỉ khi \\(\\frac{1-a}{2} > 1 \\Leftrightarrow 1 - a > 2 \\Leftrightarrow a < -1\\)."
  },
  {
    "id": "C3_46",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Câu 46",
    "question": "Tích phân \\(I = \\int_0^1 \\frac{x^{a-1}}{\\sqrt{(x^2+1)\\sin x}}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(a \\in \\mathbb{R}\\).",
      "\\(a > \\frac{1}{2}\\).",
      "\\(\\frac{1}{2} < a < 1\\).",
      "\\(a < 1\\)."
    ],
    "correct": 1,
    "explanation": "Điểm kỳ dị là \\(x = 0\\). Khi \\(x \\to 0^+\\): \\(\\frac{x^{a-1}}{\\sqrt{(x^2+1)\\sin x}} \\sim \\frac{x^{a-1}}{x^{1/2}} = \\frac{1}{x^{\\frac{3}{2}-a}}\\).<br>Tích phân suy rộng loại 2 hội tụ khi và chỉ khi \\(\\frac{3}{2} - a < 1 \\Leftrightarrow a > \\frac{1}{2}\\)."
  },
  {
    "id": "C3_47",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Câu 47",
    "question": "Tích phân \\(I = \\int_0^1 \\frac{a+\\sin x}{x\\sqrt{x}}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(a = 0\\).",
      "\\(a \\ne 0\\).",
      "\\(-\\frac{1}{2} < a < 1\\).",
      "\\(a < 1\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0^+\\): Nếu \\(a \\ne 0\\) thì \\(\\frac{a+\\sin x}{x^{3/2}} \\sim \\frac{a}{x^{3/2}}\\) (\\(\\alpha = \\frac{3}{2} \\ge 1 \\Rightarrow\\) phân kỳ).<br>Nếu \\(a = 0\\) thì \\(\\frac{\\sin x}{x^{3/2}} \\sim \\frac{x}{x^{3/2}} = \\frac{1}{x^{1/2}}\\) (\\(\\alpha = \\frac{1}{2} < 1 \\Rightarrow\\) hội tụ). Vậy \\(a = 0\\)."
  },
  {
    "id": "C3_48",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Câu 48",
    "question": "Tích phân \\(I = \\int_0^2 \\frac{x^{2a}}{\\sqrt{(x^2+x)(3-x)}}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(a \\in \\mathbb{R}\\).",
      "\\(a < 1\\).",
      "\\(a > -\\frac{1}{4}\\).",
      "\\(-\\frac{1}{4} < a < 1\\)."
    ],
    "correct": 2,
    "explanation": "Điểm kỳ dị duy nhất trên \\([0;2]\\) là \\(x = 0\\). Khi \\(x \\to 0^+\\): \\(\\frac{x^{2a}}{\\sqrt{(x^2+x)(3-x)}} \\sim \\frac{x^{2a}}{\\sqrt{3x}} = \\frac{1}{\\sqrt{3}x^{\\frac{1}{2}-2a}}\\).<br>Hội tụ khi và chỉ khi \\(\\frac{1}{2} - 2a < 1 \\Leftrightarrow 2a > -\\frac{1}{2} \\Leftrightarrow a > -\\frac{1}{4}\\)."
  },
  {
    "id": "C3_49",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Câu 49",
    "question": "Tích phân \\(I = \\int_0^1 \\frac{x^a}{\\sqrt{x(x+1)(2-x)}}dx\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(a > -\\frac{1}{2}\\).",
      "\\(a < \\frac{1}{2}\\).",
      "\\(a < -1\\).",
      "\\(a\\) tùy ý."
    ],
    "correct": 0,
    "explanation": "Điểm kỳ dị trên \\([0;1]\\) là \\(x = 0\\). Khi \\(x \\to 0^+\\): \\(\\frac{x^a}{\\sqrt{x(x+1)(2-x)}} \\sim \\frac{x^a}{\\sqrt{2}x^{1/2}} = \\frac{1}{\\sqrt{2}x^{\\frac{1}{2}-a}}\\).<br>Hội tụ khi và chỉ khi \\(\\frac{1}{2} - a < 1 \\Leftrightarrow a > -\\frac{1}{2}\\)."
  },
  {
    "id": "C3_50",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Câu 50",
    "question": "Tích phân \\(I = \\int_0^1 \\frac{(\\sqrt{x+1}-1)\\sin x}{\\sqrt[3]{x^a\\ln(x+1)}}dx\\) phân kỳ khi và chỉ khi",
    "options": [
      "\\(0 < a < 8\\).",
      "\\(8 < a < 9\\).",
      "\\(a \\ge 8\\).",
      "\\(a \\in \\mathbb{R}\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x \\to 0^+\\): Tử \\(= (\\sqrt{x+1}-1)\\sin x \\sim \\frac{x}{2}\\cdot x = \\frac{x^2}{2}\\) (bậc 2).<br>Mẫu \\(= \\sqrt[3]{x^a\\ln(x+1)} \\sim \\sqrt[3]{x^a \\cdot x} = x^{\\frac{a+1}{3}}\\).<br>Để tích phân <b>phân kỳ</b> tại \\(x = 0\\) thì \\(\\text{Bậc mẫu} - \\text{Bậc tử} \\ge 1 \\Leftrightarrow \\frac{a+1}{3} - 2 \\ge 1 \\Leftrightarrow a + 1 \\ge 9 \\Leftrightarrow a \\ge 8\\)."
  },
  {
    "id": "C3_TL01",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.1",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{dx}{x^2(x+2)}\\).",
    "options": [
      "\\(I = \\frac{1}{2} - \\frac{1}{4}\\ln 3\\).",
      "\\(I = \\frac{1}{2} + \\frac{1}{4}\\ln 3\\).",
      "\\(I = \\frac{1}{4}\\ln 3\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Tách phân thức: \\(\\frac{1}{x^2(x+2)} = \\frac{1}{2x^2} + \\frac{1}{4}\\left(\\frac{1}{x+2}-\\frac{1}{x}\\right)\\).<br>Nguyên hàm: \\(F(x) = -\\frac{1}{2x} + \\frac{1}{4}\\ln\\frac{x+2}{x}\\). Khi \\(x\\to +\\infty\\), \\(F(x)\\to 0\\).<br>Vậy \\(I = 0 - \\left(-\\frac{1}{2} + \\frac{1}{4}\\ln 3\\right) = \\frac{1}{2} - \\frac{1}{4}\\ln 3\\)."
  },
  {
    "id": "C3_TL02",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.2",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty}\\frac{dx}{(x+1)^2(x+2)}\\).",
    "options": [
      "\\(I = 1 + \\ln 2\\).",
      "\\(I = 1 - \\ln 2\\).",
      "\\(I = \\ln 2 - 1\\).",
      "\\(I = \\frac{1}{2}\\ln 2\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(u = x+1\\): \\(I = \\int_1^{+\\infty}\\frac{du}{u^2(u+1)} = \\int_1^{+\\infty}\\left(\\frac{1}{u^2}-\\frac{1}{u}+\\frac{1}{u+1}\\right)du = \\left[-\\frac{1}{u}+\\ln\\frac{u+1}{u}\\right]_1^{+\\infty} = 1 - \\ln 2\\)."
  },
  {
    "id": "C3_TL03",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.3",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty}\\frac{x\\,dx}{(x^2+1)^3}\\).",
    "options": [
      "\\(I = \\frac{1}{2}\\).",
      "\\(I = \\frac{1}{8}\\).",
      "\\(I = \\frac{1}{4}\\).",
      "\\(I = 1\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(u = x^2+1 \\Rightarrow x\\,dx = \\frac{du}{2}\\). Ta có \\(I = \\frac{1}{2}\\int_1^{+\\infty} u^{-3}du = \\frac{1}{2}\\left[-\\frac{1}{2u^2}\\right]_1^{+\\infty} = \\frac{1}{4}\\)."
  },
  {
    "id": "C3_TL04",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.4",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{dx}{x\\sqrt{x^4+1}}\\).",
    "options": [
      "\\(I = \\ln(1+\\sqrt{2})\\).",
      "\\(I = \\frac{1}{4}\\ln 2\\).",
      "\\(I = \\frac{1}{2}\\ln(1+\\sqrt{2})\\).",
      "\\(I = \\frac{\\pi}{4}\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(t = \\frac{1}{x^2} \\Rightarrow \\frac{dx}{x} = -\\frac{dt}{2t}\\). Đổi cận: \\(x=1\\to t=1,\\; x\\to+\\infty\\to t=0\\).<br>\\(I = \\frac{1}{2}\\int_0^1 \\frac{dt}{\\sqrt{t^2+1}} = \\frac{1}{2}\\left[\\ln\\left(t+\\sqrt{t^2+1}\\right)\\right]_0^1 = \\frac{1}{2}\\ln(1+\\sqrt{2})\\)."
  },
  {
    "id": "C3_TL05",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.5",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty}\\frac{dx}{(\\sqrt{x}+1)^3}\\).",
    "options": [
      "\\(I = 1\\).",
      "\\(I = \\frac{1}{2}\\).",
      "\\(I = 2\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(t = \\sqrt{x}+1 \\Rightarrow x = (t-1)^2 \\Rightarrow dx = 2(t-1)dt\\).<br>\\(I = \\int_1^{+\\infty}\\frac{2(t-1)}{t^3}dt = 2\\left[-\\frac{1}{t}+\\frac{1}{2t^2}\\right]_1^{+\\infty} = 2\\left(1-\\frac{1}{2}\\right) = 1\\)."
  },
  {
    "id": "C3_TL06",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.6",
    "question": "Tính tích phân suy rộng \\(I = \\int_2^{+\\infty}\\frac{dx}{x\\sqrt{x^2-1}}\\).",
    "options": [
      "\\(I = \\frac{\\pi}{3}\\).",
      "\\(I = \\frac{\\pi}{4}\\).",
      "\\(I = \\frac{\\pi}{2}\\).",
      "\\(I = \\frac{\\pi}{6}\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(t = \\frac{1}{x} \\Rightarrow x = \\frac{1}{t},\\; dx = -\\frac{dt}{t^2}\\). Đổi cận: \\(x = 2 \\Rightarrow t = \\frac{1}{2}\\), \\(x \\to +\\infty \\Rightarrow t \\to 0^+\\). Khi đó \\(I = \\int_0^{1/2}\\frac{dt}{\\sqrt{1-t^2}} = \\left[\\arcsin t\\right]_0^{1/2} = \\frac{\\pi}{6}\\)."
  },
  {
    "id": "C3_TL07",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.7",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{dx}{x\\sqrt[4]{1+x^3}}\\).",
    "options": [
      "\\(I = \\frac{\\pi}{3} - \\frac{2}{3}\\arctan\\sqrt[4]{2} + \\frac{1}{3}\\ln\\frac{\\sqrt[4]{2}+1}{\\sqrt[4]{2}-1}\\).",
      "\\(I = \\frac{2}{3}\\arctan\\sqrt[4]{2} + \\frac{1}{3}\\ln\\frac{\\sqrt[4]{2}+1}{\\sqrt[4]{2}-1}\\).",
      "\\(I = \\frac{\\pi}{6} + \\frac{1}{3}\\ln(\\sqrt[4]{2}+1)\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(t = \\sqrt[4]{1+x^3} \\Rightarrow x^3 = t^4-1 \\Rightarrow \\frac{dx}{x} = \\frac{4t^3 dt}{3(t^4-1)}\\).<br>\\(I = \\frac{4}{3}\\int_{\\sqrt[4]{2}}^{+\\infty}\\frac{t^2 dt}{t^4-1} = \\int_{\\sqrt[4]{2}}^{+\\infty}\\left[\\frac{1}{3}\\left(\\frac{1}{t-1}-\\frac{1}{t+1}\\right) + \\frac{2}{3(t^2+1)}\\right]dt\\).<br>Tính nguyên hàm từ \\(\\sqrt[4]{2}\\) đến \\(+\\infty\\) được \\(\\frac{\\pi}{3} - \\frac{2}{3}\\arctan\\sqrt[4]{2} + \\frac{1}{3}\\ln\\frac{\\sqrt[4]{2}+1}{\\sqrt[4]{2}-1} \\approx 1,2185\\)."
  },
  {
    "id": "C3_TL08",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.8",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{\\ln x}{x^2}dx\\).",
    "options": [
      "\\(I = 0\\).",
      "\\(I = 1\\).",
      "\\(I = 2\\).",
      "\\(I = \\frac{1}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Tích phân từng phần với \\(u = \\ln x,\\; dv = \\frac{dx}{x^2}\\):<br>\\(I = \\left[-\\frac{\\ln x}{x}\\right]_1^{+\\infty} + \\int_1^{+\\infty}\\frac{dx}{x^2} = 0 + \\left[-\\frac{1}{x}\\right]_1^{+\\infty} = 1\\)."
  },
  {
    "id": "C3_TL09",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.9",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{\\ln x}{x^3}dx\\).",
    "options": [
      "\\(I = 1\\).",
      "\\(I = \\frac{1}{2}\\).",
      "\\(I = \\frac{1}{4}\\).",
      "\\(I = \\frac{1}{3}\\)."
    ],
    "correct": 2,
    "explanation": "Tích phân từng phần với \\(u = \\ln x,\\; dv = \\frac{dx}{x^3}\\):<br>\\(I = \\left[-\\frac{\\ln x}{2x^2}\\right]_1^{+\\infty} + \\frac{1}{2}\\int_1^{+\\infty}\\frac{dx}{x^3} = 0 + \\frac{1}{2}\\left[-\\frac{1}{2x^2}\\right]_1^{+\\infty} = \\frac{1}{4}\\)."
  },
  {
    "id": "C3_TL10",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.10",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{\\arctan x}{x^2}dx\\).",
    "options": [
      "\\(I = \\frac{\\pi}{4} + \\frac{1}{2}\\ln 2\\).",
      "\\(I = \\frac{\\pi}{4} - \\frac{1}{2}\\ln 2\\).",
      "\\(I = \\frac{\\pi}{2} + \\ln 2\\).",
      "\\(I = \\frac{\\pi}{4} + \\ln 2\\)."
    ],
    "correct": 0,
    "explanation": "Tích phân từng phần \\(u = \\arctan x,\\; dv = \\frac{dx}{x^2}\\):<br>\\(I = \\left[-\\frac{\\arctan x}{x}\\right]_1^{+\\infty} + \\int_1^{+\\infty}\\frac{dx}{x(1+x^2)} = \\frac{\\pi}{4} + \\left[\\ln\\frac{x}{\\sqrt{1+x^2}}\\right]_1^{+\\infty} = \\frac{\\pi}{4} + \\frac{1}{2}\\ln 2\\)."
  },
  {
    "id": "C3_TL11",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.11",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty}e^{-\\sqrt{x}}dx\\).",
    "options": [
      "\\(I = 1\\).",
      "\\(I = 2\\).",
      "\\(I = \\frac{1}{2}\\).",
      "\\(I = e\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(t = \\sqrt{x} \\Rightarrow x = t^2,\\; dx = 2t\\,dt\\).<br>\\(I = \\int_0^{+\\infty}2te^{-t}dt = 2\\left[-(t+1)e^{-t}\\right]_0^{+\\infty} = 2\\)."
  },
  {
    "id": "C3_TL12",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.12",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{x^3}{e^{x^2}}dx\\).",
    "options": [
      "\\(I = \\frac{2}{e}\\).",
      "\\(I = e\\).",
      "\\(I = \\frac{1}{2e}\\).",
      "\\(I = \\frac{1}{e}\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(u = x^2 \\Rightarrow 2x\\,dx = du\\). Ta có:<br>\\(I = \\frac{1}{2}\\int_1^{+\\infty}ue^{-u}du = \\frac{1}{2}\\left[-(u+1)e^{-u}\\right]_1^{+\\infty} = \\frac{1}{2}\\cdot 2e^{-1} = \\frac{1}{e}\\)."
  },
  {
    "id": "C3_TL13",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.13",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty}x^2 e^{-x}dx\\).",
    "options": [
      "\\(I = 1\\).",
      "\\(I = 2\\).",
      "\\(I = 4\\).",
      "\\(I = \\frac{1}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Tích phân từng phần hai lần (đặt \\(u = x^2,\\; dv = e^{-x}dx\\) rồi đặt \\(u = 2x,\\; dv = e^{-x}dx\\)): \\(\\int x^2 e^{-x}dx = -(x^2 + 2x + 2)e^{-x} + C\\). Thế cận qua giới hạn: \\(I = \\lim_{b\\to+\\infty}\\left[-(x^2+2x+2)e^{-x}\\right]_0^b = 0 - (-2) = 2\\)."
  },
  {
    "id": "C3_TL14",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.14",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty}\\frac{x\\arctan x}{\\sqrt{(1+x^2)^3}}dx\\).",
    "options": [
      "\\(I = 1\\).",
      "\\(I = \\frac{\\pi}{2}\\).",
      "\\(I = \\frac{1}{2}\\).",
      "\\(I = \\frac{\\pi}{4}\\)."
    ],
    "correct": 0,
    "explanation": "Từng phần: \\(u = \\arctan x,\\; dv = \\frac{x\\,dx}{(1+x^2)^{3/2}} \\Rightarrow v = -\\frac{1}{\\sqrt{1+x^2}}\\).<br>\\(I = \\left[-\\frac{\\arctan x}{\\sqrt{1+x^2}}\\right]_0^{+\\infty} + \\int_0^{+\\infty}\\frac{dx}{(1+x^2)^{3/2}} = 0 + \\left.\\frac{x}{\\sqrt{1+x^2}}\\right|_0^{+\\infty} = 1\\)."
  },
  {
    "id": "C3_TL15",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.15",
    "question": "Tính tích phân suy rộng \\(I = \\int_{-\\infty}^{+\\infty}\\frac{dx}{x^2+2x+10}\\).",
    "options": [
      "\\(I = \\frac{\\pi}{6}\\).",
      "\\(I = \\pi\\).",
      "\\(I = \\frac{\\pi}{3}\\).",
      "\\(I = \\frac{\\pi}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Viết lại \\(x^2+2x+10 = (x+1)^2+3^2\\).<br>Do đó \\(I = \\frac{1}{3}\\left[\\arctan\\frac{x+1}{3}\\right]_{-\\infty}^{+\\infty} = \\frac{1}{3}\\left(\\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right)\\right) = \\frac{\\pi}{3}\\)."
  },
  {
    "id": "C3_TL16",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.16",
    "question": "Tính giá trị chính xác của tích phân suy rộng loại 2: \\(I = \\int_0^1\\frac{dx}{(2-x)\\sqrt{1-x}}\\).",
    "options": [
      "\\(I = \\pi\\).",
      "\\(I = \\frac{\\pi}{4}\\).",
      "\\(I = \\frac{\\pi}{3}\\).",
      "\\(I = \\frac{\\pi}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(t = \\sqrt{1-x} \\Rightarrow x = 1-t^2,\\; dx = -2t\\,dt\\).<br>\\(I = \\int_0^1 \\frac{2t\\,dt}{(t^2+1)t} = \\left[2\\arctan t\\right]_0^1 = 2\\cdot\\frac{\\pi}{4} = \\frac{\\pi}{2}\\)."
  },
  {
    "id": "C3_TL17",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 2.17",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^2\\frac{dx}{\\sqrt{x^2-1}}\\).",
    "options": [
      "\\(I = \\ln(2+\\sqrt{3})\\).",
      "\\(I = \\ln(\\sqrt{3}-1)\\).",
      "\\(I = \\frac{\\pi}{3}\\).",
      "\\(I = +\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Vì \\(\\alpha = \\frac{1}{2} < 1\\) tại \\(x = 1^+\\) nên tích phân hội tụ.<br>Nguyên hàm: \\(I = \\left[\\ln\\left|x+\\sqrt{x^2-1}\\right|\\right]_1^2 = \\ln(2+\\sqrt{3}) - \\ln 1 = \\ln(2+\\sqrt{3})\\)."
  },
  {
    "id": "C3_TL18",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.1",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\sqrt{x}\\ln\\left(1+\\frac{1}{x^2}\\right)dx\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to +\\infty\\), \\(\\ln\\left(1+\\frac{1}{x^2}\\right) \\sim \\frac{1}{x^2}\\), nên \\(f(x) \\sim \\frac{\\sqrt{x}}{x^2} = \\frac{1}{x^{3/2}}\\).<br>Vì \\(\\alpha = \\frac{3}{2} > 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_TL19",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.2",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{\\sqrt{x}\\,dx}{x^2+\\sin x}\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Với \\(x\\ge 1\\), hàm dưới tích phân luôn dương và khi \\(x\\to+\\infty\\), \\(x^2+\\sin x \\sim x^2 \\Rightarrow f(x) \\sim \\frac{\\sqrt{x}}{x^2} = \\frac{1}{x^{3/2}}\\).<br>Do \\(\\alpha = \\frac{3}{2} > 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_TL20",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.3",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{\\ln(1+x^2)}{x}dx\\).",
    "options": [
      "Hội tụ, vì so sánh được với \\(\\int_1^{+\\infty}\\frac{dx}{x^2}\\).",
      "Hội tụ, vì so sánh được với \\(\\int_1^{+\\infty}\\frac{dx}{x^{3/2}}\\).",
      "Phân kỳ, vì so sánh được với \\(\\int_1^{+\\infty}\\frac{dx}{x}\\).",
      "Phân kỳ, vì so sánh được với \\(\\int_1^{+\\infty}\\frac{dx}{\\sqrt{x}}\\)."
    ],
    "correct": 2,
    "explanation": "Với mọi \\(x\\ge 1\\), \\(\\ln(1+x^2) \\ge \\ln 2 > 0\\), nên \\(\\frac{\\ln(1+x^2)}{x} \\ge \\frac{\\ln 2}{x}\\).<br>Vì \\(\\int_1^{+\\infty}\\frac{dx}{x}\\) phân kỳ (\\(\\alpha = 1\\)) nên \\(I\\) phân kỳ."
  },
  {
    "id": "C3_TL21",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.4",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{\\ln(1+x)}{x^2\\sqrt{x}}dx\\).",
    "options": [
      "Hội tụ, vì bị chặn trên bởi \\(\\frac{1}{x^2}\\) khi \\(x\\) lớn.",
      "Phân kỳ, vì bị chặn dưới bởi \\(\\frac{1}{x}\\) khi \\(x\\) lớn.",
      "Phân kỳ, vì bị chặn dưới bởi \\(\\frac{1}{x^{3/2}}\\) khi \\(x\\) lớn.",
      "Hội tụ, vì bị chặn trên bởi \\(\\frac{1}{x}\\) khi \\(x\\) lớn."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to +\\infty\\), \\(\\lim_{x\\to+\\infty}\\frac{\\ln(1+x)}{x^{1/2}} = 0\\) nên \\(0 < \\frac{\\ln(1+x)}{x^{5/2}} < \\frac{1}{x^2}\\) với \\(x\\) đủ lớn.<br>Vì \\(\\int_1^{+\\infty}\\frac{dx}{x^2}\\) hội tụ (\\(\\alpha = 2 > 1\\)) nên \\(I\\) hội tụ."
  },
  {
    "id": "C3_TL22",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.5",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{\\arctan x}{x}dx\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{\\pi}{2x}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{\\pi}{2x^2}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{\\pi}{2x}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{\\pi}{2x^2}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to +\\infty\\), \\(\\arctan x \\to \\frac{\\pi}{2}\\), do đó \\(f(x) \\sim \\frac{\\pi}{2x}\\).<br>Vì \\(\\int_1^{+\\infty}\\frac{dx}{x}\\) phân kỳ (\\(\\alpha = 1\\)) nên \\(I\\) phân kỳ."
  },
  {
    "id": "C3_TL23",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.6",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{\\arctan x}{x\\sqrt{x}}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{\\pi}{2x^{3/2}}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{\\pi}{2x^{3/2}}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x\\to +\\infty\\), \\(\\arctan x \\to \\frac{\\pi}{2}\\), nên \\(f(x) \\sim \\frac{\\pi}{2x^{3/2}}\\).<br>Do \\(\\alpha = \\frac{3}{2} > 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_TL24",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.7",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\left(1-\\cos\\frac{1}{x}\\right)dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{2x^2}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{2x^2}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to +\\infty\\), \\(\\frac{1}{x}\\to 0 \\Rightarrow 1-\\cos\\frac{1}{x} \\sim \\frac{1}{2}\\left(\\frac{1}{x}\\right)^2 = \\frac{1}{2x^2}\\).<br>Vì \\(\\alpha = 2 > 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_TL25",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.8",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{dx}{x\\sqrt{x^4+x^2+1}}\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^3}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^3}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^2}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to +\\infty\\), giữ số hạng bậc cao nhất trong căn là \\(\\sqrt{x^4} = x^2\\), nên \\(f(x) \\sim \\frac{1}{x\\cdot x^2} = \\frac{1}{x^3}\\).<br>Vì \\(\\alpha = 3 > 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_TL26",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.9",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để tích phân suy rộng \\(I = \\int_4^{+\\infty}\\frac{dx}{x(\\ln x)^p}\\) hội tụ.",
    "options": [
      "\\(p > 0\\).",
      "\\(p \\ge 1\\).",
      "\\(p > 1\\).",
      "\\(p < 1\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(u = \\ln x \\Rightarrow du = \\frac{dx}{x}\\). Tích phân trở thành \\(I = \\int_{\\ln 4}^{+\\infty}\\frac{du}{u^p}\\).<br>Tích phân chuẩn \\(\\int_a^{+\\infty}\\frac{du}{u^p}\\) hội tụ khi và chỉ khi \\(p > 1\\)."
  },
  {
    "id": "C3_TL27",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.10",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{x}{1+x^p}dx\\) hội tụ.",
    "options": [
      "\\(p > 1\\).",
      "\\(p > 2\\).",
      "\\(p \\ge 2\\).",
      "\\(p > 0\\)."
    ],
    "correct": 1,
    "explanation": "• Nếu \\(p \\le 0\\): khi \\(x\\to +\\infty\\), \\(\\frac{x}{1+x^p} \\not\\to 0\\) nên phân kỳ.<br>• Nếu \\(p > 0\\): khi \\(x\\to +\\infty\\), \\(\\frac{x}{1+x^p} \\sim \\frac{1}{x^{p-1}}\\), hội tụ khi và chỉ khi \\(p - 1 > 1 \\Leftrightarrow p > 2\\)."
  },
  {
    "id": "C3_TL28",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.11",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{dx}{\\sqrt{\\tan x}}\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 0,
    "explanation": "Tích phân chỉ có một điểm kỳ dị là \\(x = 0\\). Khi \\(x\\to 0^+\\), \\(\\tan x \\sim x \\Rightarrow \\frac{1}{\\sqrt{\\tan x}} \\sim \\frac{1}{x^{1/2}}\\).<br>Vì đây là tích phân loại 2 tại điểm kỳ dị và \\(\\alpha = \\frac{1}{2} < 1\\) nên \\(I\\) hội tụ."
  },
  {
    "id": "C3_TL29",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.12",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{\\sqrt{x}}{e^{\\sin x}-1}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 2,
    "explanation": "Điểm kỳ dị tại \\(x = 0\\). Khi \\(x\\to 0^+\\): \\(e^{\\sin x}-1 \\sim \\sin x \\sim x \\Rightarrow f(x) \\sim \\frac{\\sqrt{x}}{x} = \\frac{1}{x^{1/2}}\\).<br>Với tích phân loại 2, \\(\\alpha = \\frac{1}{2} < 1\\) nên \\(I\\) hội tụ."
  },
  {
    "id": "C3_TL30",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.13",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{dx}{e^{\\sqrt[4]{x}}-1}\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/4}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/4}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x\\to 0^+\\), \\(e^{\\sqrt[4]{x}}-1 \\sim \\sqrt[4]{x} = x^{1/4}\\).<br>Vì điểm kỳ dị tại \\(x = 0\\) có bậc \\(\\alpha = \\frac{1}{4} < 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_TL31",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.14",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{x\\,dx}{\\tan x - \\sin x}\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{2}{x^2}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{2}{x^2}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to 0^+\\), \\(\\tan x - \\sin x = \\tan x(1-\\cos x) \\sim x\\cdot\\frac{x^2}{2} = \\frac{x^3}{2}\\).<br>Do đó \\(f(x) \\sim \\frac{x}{x^3/2} = \\frac{2}{x^2}\\). Tại điểm kỳ dị \\(x = 0\\), \\(\\alpha = 2 \\ge 1\\) nên \\(I\\) phân kỳ."
  },
  {
    "id": "C3_TL32",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.15",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{\\sqrt{x}}{e^{\\sin 2x}-1}dx\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{2x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{2x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{2x}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{2x^{3/2}}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 0,
    "explanation": "Tại điểm kỳ dị \\(x\\to 0^+\\): \\(e^{\\sin 2x}-1 \\sim \\sin 2x \\sim 2x\\), nên \\(f(x) \\sim \\frac{\\sqrt{x}}{2x} = \\frac{1}{2x^{1/2}}\\).<br>Do \\(\\alpha = \\frac{1}{2} < 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_TL33",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.16",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{\\sin\\sqrt{x}}{e^{\\sqrt[3]{x^2}}-1}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/6}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{7/6}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{7/6}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/6}}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 3,
    "explanation": "Tại \\(x\\to 0^+\\): \\(\\sin\\sqrt{x} \\sim x^{1/2}\\) và \\(e^{\\sqrt[3]{x^2}}-1 \\sim x^{2/3}\\).<br>Khi đó \\(f(x) \\sim \\frac{x^{1/2}}{x^{2/3}} = \\frac{1}{x^{1/6}}\\). Vì đây là tích phân tại điểm kỳ dị \\(x = 0\\) và \\(\\alpha = \\frac{1}{6} < 1\\) nên \\(I\\) hội tụ."
  },
  {
    "id": "C3_TL34",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.17",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{\\ln(1+\\sqrt{x})}{e^{\\sin x}-1}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 1,
    "explanation": "Tại \\(x\\to 0^+\\): \\(\\ln(1+\\sqrt{x}) \\sim \\sqrt{x}\\) và \\(e^{\\sin x}-1 \\sim \\sin x \\sim x\\).<br>Do đó \\(f(x) \\sim \\frac{\\sqrt{x}}{x} = \\frac{1}{x^{1/2}}\\). Vì \\(\\alpha = \\frac{1}{2} < 1\\) tại điểm kỳ dị nên \\(I\\) hội tụ."
  },
  {
    "id": "C3_TL35",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.18",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{1-\\cos\\sqrt{x}}{x\\sqrt{x}}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{2x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{2x^{3/2}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{2x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{2x^{3/2}}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 2,
    "explanation": "Tại \\(x\\to 0^+\\), \\(1-\\cos\\sqrt{x} \\sim \\frac{(\\sqrt{x})^2}{2} = \\frac{x}{2}\\).<br>Suy ra \\(f(x) \\sim \\frac{x/2}{x^{3/2}} = \\frac{1}{2x^{1/2}}\\). Vì điểm kỳ dị tại \\(0\\) có \\(\\alpha = \\frac{1}{2} < 1\\) nên \\(I\\) hội tụ."
  },
  {
    "id": "C3_TL36",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.19",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{\\sqrt{x}}{\\ln(1+x)}dx\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to 0^+\\), \\(\\ln(1+x) \\sim x\\), nên \\(f(x) \\sim \\frac{\\sqrt{x}}{x} = \\frac{1}{x^{1/2}}\\).<br>Tại điểm kỳ dị \\(x = 0\\), \\(\\alpha = \\frac{1}{2} < 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_TL37",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": false,
    "source": "Chương 3 - Tự luận Bài 3.20",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{e^{\\sqrt{x}}-1}{x}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 1,
    "explanation": "Tại \\(x\\to 0^+\\), \\(e^{\\sqrt{x}}-1 \\sim \\sqrt{x} = x^{1/2}\\), nên \\(f(x) \\sim \\frac{x^{1/2}}{x} = \\frac{1}{x^{1/2}}\\).<br>Vì điểm kỳ dị tại \\(0\\) có \\(\\alpha = \\frac{1}{2} < 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C4_01",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 1",
    "question": "Chuỗi \\(\\sum_{n=0}^{+\\infty} q^n\\) hội tụ nếu",
    "options": [
      "\\(q < 1\\).",
      "\\(|q| < 1\\).",
      "\\(q > 1\\).",
      "\\(q > -1\\)."
    ],
    "correct": 1,
    "explanation": "Chuỗi cấp số nhân \\(\\sum_{n=0}^{+\\infty} q^n\\) hội tụ khi và chỉ khi \\(|q| < 1\\) (tức \\(-1 < q < 1\\)) và có tổng \\(S = \\frac{1}{1-q}\\)."
  },
  {
    "id": "C4_02",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 2",
    "question": "Chuỗi \\(\\sum_{n=0}^{+\\infty} \\frac{1}{2^n}\\)",
    "options": [
      "hội tụ và có tổng là 2.",
      "hội tụ và có tổng là 1.",
      "phân kỳ.",
      "hội tụ và có tổng là \\(\\frac{1}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Đây là chuỗi cấp số nhân với số hạng đầu \\(u_0 = 1\\) (ứng với \\(n=0\\)) và công bội \\(q = \\frac{1}{2} < 1\\).<br>Chuỗi hội tụ và có tổng \\(S = \\frac{1}{1 - 1/2} = 2\\)."
  },
  {
    "id": "C4_03",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 3",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{1}{n^{p-2}} + \\frac{1}{n^{1-q}}\\right)\\) hội tụ nếu và chỉ nếu",
    "options": [
      "\\(p > 3; q > 0\\).",
      "\\(p > 3; q < 0\\).",
      "\\(p \\le 3; q < 0\\).",
      "\\(p \\ge 3; q < 0\\)."
    ],
    "correct": 1,
    "explanation": "Tổng hai chuỗi dương hội tụ khi cả hai chuỗi Riemann cùng hội tụ:<br>\\(\\begin{cases} p - 2 > 1 \\\\ 1 - q > 1 \\end{cases} \\Leftrightarrow \\begin{cases} p > 3 \\\\ q < 0 \\end{cases}\\)."
  },
  {
    "id": "C4_04",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 4",
    "question": "Chuỗi nào trong ba chuỗi sau \\(S_1 = \\sum_{n=0}^{+\\infty}\\left(\\frac{\\sin 2}{\\pi}\\right)^n; S_2 = \\sum_{n=1}^{+\\infty}\\frac{1}{\\sqrt[3]{n}}; S_3 = \\sum_{n=1}^{+\\infty}\\left(\\frac{2n}{n+1}\\right)^n\\) phân kỳ?",
    "options": [
      "\\(S_2\\) và \\(S_3\\).",
      "\\(S_1\\) và \\(S_3\\).",
      "\\(S_1\\) và \\(S_2\\).",
      "Cả ba chuỗi phân kỳ."
    ],
    "correct": 0,
    "explanation": "• \\(S_1\\): Chuỗi cấp số nhân có \\(|q| = \\left|\\frac{\\sin 2}{\\pi}\\right| < \\frac{1}{\\pi} < 1 \\Rightarrow S_1\\) hội tụ.<br>• \\(S_2\\): Chuỗi Riemann với \\(\\alpha = \\frac{1}{3} \\le 1 \\Rightarrow S_2\\) phân kỳ.<br>• \\(S_3\\): \\(\\lim_{n\\to\\infty}\\left(\\frac{2n}{n+1}\\right)^n = +\\infty \\ne 0 \\Rightarrow S_3\\) phân kỳ."
  },
  {
    "id": "C4_05",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 5",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{n^2+A^2}\\) (\\(A\\) là tham số) hội tụ tuyệt đối khi và chỉ khi",
    "options": [
      "\\(A \\ge 1\\).",
      "\\(A\\) tùy ý.",
      "\\(A > 2\\).",
      "\\(A > 1\\)."
    ],
    "correct": 1,
    "explanation": "Xét chuỗi trị tuyệt đối: \\(\\sum_{n=1}^{+\\infty}\\frac{1}{n^2+A^2}\\). Khi \\(n \\to \\infty\\), \\(\\frac{1}{n^2+A^2} \\sim \\frac{1}{n^2}\\) (\\(\\alpha = 2 > 1\\)) luôn hội tụ với mọi giá trị của \\(A\\)."
  },
  {
    "id": "C4_06",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 6",
    "question": "Tìm \\(p\\) để chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{n^2+3}{(n+1)(n^p+1)}\\) (\\(p\\) là tham số) hội tụ.",
    "options": [
      "\\(p < 2\\).",
      "\\(p \\ge 2\\).",
      "\\(p > 2\\).",
      "\\(p > 1\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(n \\to +\\infty\\): Tử có bậc \\(2\\), mẫu có bậc \\(1 + \\max(p, 0)\\).<br>Để chuỗi hội tụ: \\(\\text{Bậc mẫu} - \\text{Bậc tử} > 1 \\Leftrightarrow (1 + p) - 2 > 1 \\Leftrightarrow p > 2\\)."
  },
  {
    "id": "C4_07",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 7",
    "question": "Bằng cách so sánh với chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{1}{n^\\alpha}\\), mệnh đề nào sau đây đúng?",
    "options": [
      "\\(\\sum_{n=1}^{+\\infty}\\frac{n+1}{n^2+3}\\) hội tụ.",
      "\\(\\sum_{n=1}^{+\\infty}\\frac{n+1}{n(\\sqrt{n^3}+2)}\\) hội tụ.",
      "\\(\\sum_{n=1}^{+\\infty}\\frac{2n+1}{5n^2+3}\\) hội tụ.",
      "\\(\\sum_{n=1}^{+\\infty}\\frac{7n+3}{n(\\sqrt{n^5}+1)}\\) phân kỳ."
    ],
    "correct": 1,
    "explanation": "Tính hiệu \\(\\alpha = \\text{Bậc mẫu} - \\text{Bậc tử}\\):<br>• A: \\(\\alpha = 2 - 1 = 1 \\le 1\\) (phân kỳ \\(\\Rightarrow\\) A sai).<br>• B: \\(\\alpha = \\left(1 + \\frac{3}{2}\\right) - 1 = \\frac{3}{2} > 1\\) (hội tụ \\(\\Rightarrow\\) B đúng).<br>• C: \\(\\alpha = 2 - 1 = 1 \\le 1\\) (phân kỳ \\(\\Rightarrow\\) C sai).<br>• D: \\(\\alpha = \\left(1 + \\frac{5}{2}\\right) - 1 = \\frac{5}{2} > 1\\) (hội tụ \\(\\Rightarrow\\) D sai)."
  },
  {
    "id": "C4_08",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 8",
    "question": "Bằng cách so sánh với chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{1}{n^\\alpha}\\), mệnh đề nào sau đây đúng?",
    "options": [
      "\\(\\sum_{n=1}^{+\\infty}\\frac{n+1}{n^2+\\ln n}\\) hội tụ.",
      "\\(\\sum_{n=1}^{+\\infty}\\frac{n+1}{n(\\sqrt{n^3}+5)}\\) phân kỳ.",
      "\\(\\sum_{n=1}^{+\\infty}\\frac{2n+1}{5n^2+3}\\) hội tụ.",
      "\\(\\sum_{n=1}^{+\\infty}\\frac{2n+3}{n^5+\\ln(n+1)}\\) hội tụ."
    ],
    "correct": 3,
    "explanation": "Tính hiệu \\(\\alpha = \\text{Bậc mẫu} - \\text{Bậc tử}\\) (lưu ý \\(\\ln n\\) tăng chậm hơn mọi lũy thừa \\(n^\\varepsilon\\) nên bỏ qua khi cộng với \\(n^k\\)):<br>• A: \\(\\alpha = 2 - 1 = 1\\) (phân kỳ).<br>• B: \\(\\alpha = 2,5 - 1 = 1,5 > 1\\) (hội tụ).<br>• C: \\(\\alpha = 2 - 1 = 1\\) (phân kỳ).<br>• D: \\(\\alpha = 5 - 1 = 4 > 1\\) (hội tụ \\(\\Rightarrow\\) D đúng)."
  },
  {
    "id": "C4_09",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 9",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{n^2+2n}{(3n+1)n^{\\alpha-1}}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha > 3\\).",
      "\\(\\alpha < 3\\).",
      "\\(\\alpha \\le 3\\).",
      "\\(\\alpha \\ge 3\\)."
    ],
    "correct": 0,
    "explanation": "Bậc tử là \\(2\\), bậc mẫu là \\(1 + (\\alpha - 1) = \\alpha\\).<br>Chuỗi hội tụ \\(\\Leftrightarrow \\text{Bậc mẫu} - \\text{Bậc tử} > 1 \\Leftrightarrow \\alpha - 2 > 1 \\Leftrightarrow \\alpha > 3\\)."
  },
  {
    "id": "C4_10",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 10",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{n^2+2n}{n^3+n^\\alpha+1}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha > 1\\).",
      "\\(\\alpha < 3\\).",
      "\\(\\alpha \\ge 3\\).",
      "\\(\\alpha > 3\\)."
    ],
    "correct": 3,
    "explanation": "Bậc tử là \\(2\\), bậc mẫu là \\(\\max(3, \\alpha)\\).<br>Chuỗi hội tụ \\(\\Leftrightarrow \\max(3, \\alpha) - 2 > 1 \\Leftrightarrow \\max(3, \\alpha) > 3 \\Leftrightarrow \\alpha > 3\\)."
  },
  {
    "id": "C4_11",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 11",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{n^2+2n}{n^4+n^\\alpha+1}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha > 1\\).",
      "\\(\\alpha < 3\\).",
      "\\(\\alpha \\in \\mathbb{R}\\).",
      "\\(\\alpha > 3\\)."
    ],
    "correct": 2,
    "explanation": "Bậc tử là \\(2\\), còn dưới mẫu đã có sẵn \\(n^4\\) nên bậc mẫu là \\(\\max(4, \\alpha) \\ge 4\\) với mọi \\(\\alpha \\in \\mathbb{R}\\).<br>Do đó \\(\\text{Bậc mẫu} - \\text{Bậc tử} \\ge 4 - 2 = 2 > 1\\) với mọi \\(\\alpha \\in \\mathbb{R}\\)."
  },
  {
    "id": "C4_12",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 12",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{n^2+n^\\alpha+2n}{n^4+1}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha > 1\\).",
      "\\(\\alpha < 3\\).",
      "\\(\\alpha \\ge 3\\).",
      "\\(\\alpha > 3\\)."
    ],
    "correct": 1,
    "explanation": "Bậc mẫu là \\(4\\), bậc tử là \\(\\max(2, \\alpha)\\).<br>Chuỗi hội tụ \\(\\Leftrightarrow 4 - \\max(2, \\alpha) > 1 \\Leftrightarrow \\max(2, \\alpha) < 3 \\Leftrightarrow \\alpha < 3\\)."
  },
  {
    "id": "C4_13",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 13",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{n^2+n^\\alpha+2}{n^3+1}\\) phân kỳ khi và chỉ khi",
    "options": [
      "\\(\\alpha > 2\\).",
      "\\(\\alpha < 2\\).",
      "\\(\\alpha \\in \\mathbb{R}\\).",
      "Không tồn tại \\(\\alpha\\)."
    ],
    "correct": 2,
    "explanation": "Trên tử đã có sẵn \\(n^2\\) nên bậc tử \\(\\ge 2\\), còn bậc mẫu là \\(3\\).<br>Do đó \\(\\text{Bậc mẫu} - \\text{Bậc tử} \\le 3 - 2 = 1\\) với mọi \\(\\alpha \\in \\mathbb{R}\\), nên chuỗi luôn phân kỳ với mọi \\(\\alpha \\in \\mathbb{R}\\)."
  },
  {
    "id": "C4_14",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 14",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{1}{n^{\\alpha-1}} + \\frac{1}{n^{3-\\beta}}\\right)\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha > 2\\) và \\(\\beta < 3\\).",
      "\\(\\alpha < 2\\) và \\(\\beta > 2\\).",
      "\\(\\alpha > 1\\) và \\(\\beta < 3\\).",
      "\\(\\alpha > 2\\) và \\(\\beta < 2\\)."
    ],
    "correct": 3,
    "explanation": "Tổng hai chuỗi dương hội tụ khi cả hai chuỗi thành phần cùng hội tụ:<br>\\(\\begin{cases} \\alpha - 1 > 1 \\\\ 3 - \\beta > 1 \\end{cases} \\Leftrightarrow \\begin{cases} \\alpha > 2 \\\\ \\beta < 2 \\end{cases}\\)."
  },
  {
    "id": "C4_15",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 15",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{1}{n^{\\alpha-1}} + 3^n\\right)\\) phân kỳ khi và chỉ khi",
    "options": [
      "\\(\\alpha > 2\\).",
      "\\(\\alpha < 2\\).",
      "\\(\\alpha > 1\\).",
      "\\(\\alpha \\in \\mathbb{R}\\)."
    ],
    "correct": 3,
    "explanation": "Vì \\(\\frac{1}{n^{\\alpha-1}} > 0\\) và \\(3^n \\to +\\infty\\) khi \\(n \\to +\\infty\\) nên \\(\\lim_{n\\to\\infty} u_n = +\\infty \\ne 0\\) với mọi \\(\\alpha \\in \\mathbb{R}\\). Do đó chuỗi luôn phân kỳ với mọi \\(\\alpha \\in \\mathbb{R}\\)."
  },
  {
    "id": "C4_16",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 16",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{3}{(q^2+1)^n}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(q > 1\\).",
      "\\(-1 < q < 1\\).",
      "\\(q \\ne 0\\).",
      "\\(0 < q < \\sqrt{2}\\)."
    ],
    "correct": 2,
    "explanation": "Đây là chuỗi cấp số nhân có công bội \\(r = \\frac{1}{q^2+1} > 0\\).<br>Chuỗi hội tụ \\(\\Leftrightarrow \\frac{1}{q^2+1} < 1 \\Leftrightarrow q^2 + 1 > 1 \\Leftrightarrow q^2 > 0 \\Leftrightarrow q \\ne 0\\)."
  },
  {
    "id": "C4_17",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 17",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{2^n + q^{2n}}{9^n}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(-3 < q < 3\\).",
      "\\(-2 < q < 2\\).",
      "\\(0 < q < 3\\).",
      "\\(q > 3\\)."
    ],
    "correct": 0,
    "explanation": "Tách thành \\(\\sum\\left(\\frac{2}{9}\\right)^n + \\sum\\left(\\frac{q^2}{9}\\right)^n\\).<br>Chuỗi đầu hội tụ vì \\(\\frac{2}{9} < 1\\). Chuỗi sau hội tụ \\(\\Leftrightarrow \\frac{q^2}{9} < 1 \\Leftrightarrow q^2 < 9 \\Leftrightarrow -3 < q < 3\\)."
  },
  {
    "id": "C4_18",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 18",
    "question": "Chuỗi \\(\\sum_{n=1}^{+\\infty}\\left[(p+1)^{2n} + q^{2n}\\right]\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(-2 < p < 0\\) và \\(-1 < q < 1\\).",
      "\\(-2 < p < 1\\) và \\(0 < q < 1\\).",
      "\\(0 < p < 2\\) và \\(-1 < q < 1\\).",
      "\\(-2 < p < 0\\) và \\(-2 < q < 2\\)."
    ],
    "correct": 0,
    "explanation": "Tổng hai chuỗi không âm hội tụ khi cả hai chuỗi cấp số nhân cùng hội tụ:<br>\\(\\begin{cases} (p+1)^2 < 1 \\\\ q^2 < 1 \\end{cases} \\Leftrightarrow \\begin{cases} |p+1| < 1 \\\\ |q| < 1 \\end{cases} \\Leftrightarrow \\begin{cases} -2 < p < 0 \\\\ -1 < q < 1 \\end{cases}\\)."
  },
  {
    "id": "C4_19",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 19",
    "question": "Xét chuỗi đan dấu \\(S = \\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{\\sqrt{n+3}}\\). Mệnh đề nào sau đây đúng?",
    "options": [
      "\\(S\\) bán hội tụ (hội tụ tương đối).",
      "\\(S\\) hội tụ tuyệt đối.",
      "\\(S\\) phân kỳ do vi phạm điều kiện cần.",
      "\\(S\\) phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 0,
    "explanation": "• Chuỗi đan dấu \\(S\\) thỏa mãn tiêu chuẩn Leibnitz (\\(\\frac{1}{\\sqrt{n+3}}\\) giảm dần về \\(0\\)) nên \\(S\\) hội tụ.<br>• Chuỗi trị tuyệt đối \\(\\sum\\frac{1}{\\sqrt{n+3}} \\sim \\sum\\frac{1}{n^{1/2}}\\) phân kỳ (\\(\\alpha = \\frac{1}{2} \\le 1\\)).<br>Vậy \\(S\\) bán hội tụ (hội tụ tương đối)."
  },
  {
    "id": "C4_20",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 20",
    "question": "Xét chuỗi đan dấu \\(S = \\sum_{n=1}^{+\\infty}(-1)^n\\frac{n+1}{n(\\sqrt{n^3}+3)}\\). Mệnh đề nào sau đây đúng?",
    "options": [
      "\\(S\\) bán hội tụ (hội tụ tương đối).",
      "\\(S\\) hội tụ tuyệt đối.",
      "\\(S\\) phân kỳ do vi phạm điều kiện cần.",
      "\\(S\\) phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 1,
    "explanation": "Xét chuỗi trị tuyệt đối: \\(|u_n| = \\frac{n+1}{n(\\sqrt{n^3}+3)} \\sim \\frac{n}{n^{5/2}} = \\frac{1}{n^{3/2}}\\).<br>Vì \\(\\alpha = \\frac{3}{2} > 1\\) nên chuỗi trị tuyệt đối hội tụ \\(\\Rightarrow S\\) hội tụ tuyệt đối."
  },
  {
    "id": "C4_21",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 21",
    "question": "Xét chuỗi đan dấu \\(S = \\sum_{n=1}^{+\\infty}(-1)^n\\arctan\\frac{n+1}{n+3}\\). Mệnh đề nào sau đây đúng?",
    "options": [
      "\\(S\\) bán hội tụ (hội tụ tương đối).",
      "\\(S\\) hội tụ tuyệt đối.",
      "\\(S\\) phân kỳ theo tiêu chuẩn Leibnitz.",
      "\\(S\\) phân kỳ theo điều kiện cần."
    ],
    "correct": 3,
    "explanation": "Khi \\(n \\to +\\infty\\), \\(\\arctan\\frac{n+1}{n+3} \\to \\arctan 1 = \\frac{\\pi}{4} \\ne 0\\). Do đó \\(\\lim_{n\\to\\infty} u_n\\) không bằng \\(0\\), chuỗi \\(S\\) phân kỳ theo điều kiện cần."
  },
  {
    "id": "C4_22",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 22",
    "question": "Chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{n^{\\alpha-1}}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha > 2\\).",
      "\\(\\alpha < 2\\).",
      "\\(\\alpha > 1\\).",
      "\\(\\alpha \\in \\mathbb{R}\\)."
    ],
    "correct": 2,
    "explanation": "Theo tiêu chuẩn Leibnitz (và điều kiện cần), chuỗi đan dấu \\(\\sum\\frac{(-1)^n}{n^p}\\) hội tụ khi và chỉ khi số mũ ở mẫu dương: \\(\\alpha - 1 > 0 \\Leftrightarrow \\alpha > 1\\)."
  },
  {
    "id": "C4_23",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 23",
    "question": "Chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}(-1)^n\\frac{n^2+1}{n^\\alpha + n + 2}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(\\alpha > 2\\).",
      "\\(\\alpha < 2\\).",
      "\\(\\alpha > 1\\).",
      "\\(\\alpha \\in \\mathbb{R}\\)."
    ],
    "correct": 0,
    "explanation": "Để chuỗi đan dấu hội tụ thì \\(\\lim_{n\\to\\infty}|u_n| = 0\\) và dãy giảm về \\(0\\), tức là bậc mẫu phải lớn hơn bậc tử: \\(\\alpha > 2\\)."
  },
  {
    "id": "C4_24",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 24",
    "question": "Chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}(-1)^n\\frac{n^2+1}{n^3+A^2}\\) hội tụ khi và chỉ khi",
    "options": [
      "\\(A > 2\\).",
      "\\(A < 2\\).",
      "\\(A > 1\\).",
      "\\(A \\in \\mathbb{R}\\)."
    ],
    "correct": 3,
    "explanation": "Với mọi \\(A \\in \\mathbb{R}\\), bậc mẫu là \\(3\\) lớn hơn bậc tử là \\(2\\), dãy \\(\\frac{n^2+1}{n^3+A^2}\\) đơn điệu giảm về \\(0\\) khi \\(n\\) đủ lớn nên chuỗi luôn hội tụ theo tiêu chuẩn Leibnitz."
  },
  {
    "id": "C4_25",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 25",
    "question": "Cho chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{(p^2+3)n^2+5}{2^n}\\) với \\(p\\) là tham số. Mệnh đề nào sau đây đúng?",
    "options": [
      "Chuỗi hội tụ với mọi \\(p\\).",
      "Chuỗi phân kỳ với mọi \\(|p| > 1\\).",
      "Nếu \\(|p| > \\sqrt{3}\\) thì chuỗi phân kỳ.",
      "Chuỗi hội tụ khi và chỉ khi \\(|p| < 2\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(L = \\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\lim_{n\\to\\infty}\\frac{\\sqrt[n]{(p^2+3)n^2+5}}{2} = \\frac{1}{2} < 1\\) với mọi \\(p \\in \\mathbb{R}\\). Vậy chuỗi hội tụ với mọi \\(p\\)."
  },
  {
    "id": "C4_26",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 26",
    "question": "Chuỗi số \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{pn^2+n+1}{2n^2+3}\\right)^n\\) với \\(p\\) là tham số hội tụ khi và chỉ khi",
    "options": [
      "\\(-2 \\le p < 2\\).",
      "\\(-2 < p \\le 2\\).",
      "\\(-2 < p < 2\\).",
      "\\(-2 \\le p \\le 2\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(\\lim_{n\\to\\infty}\\sqrt[n]{|u_n|} = \\lim_{n\\to\\infty}\\left|\\frac{pn^2+n+1}{2n^2+3}\\right| = \\frac{|p|}{2}\\).<br>• Khi \\(\\frac{|p|}{2} < 1 \\Leftrightarrow -2 < p < 2\\): chuỗi hội tụ.<br>• Khi \\(p = \\pm 2\\): \\(|u_n| = \\left(1 + \\frac{\\pm n - 2}{2n^2+3}\\right)^n \\to e^{\\pm 1/2} \\ne 0\\) nên chuỗi phân kỳ.<br>Vậy \\(-2 < p < 2\\)."
  },
  {
    "id": "C4_27",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 27",
    "question": "Chuỗi số \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{2n^2+n+1}{pn^2+3}\\right)^n\\) với \\(p\\) là tham số hội tụ khi và chỉ khi",
    "options": [
      "\\(p \\le -2\\) hoặc \\(p \\ge 2\\).",
      "\\(p < -2\\).",
      "\\(p > 2\\).",
      "\\(p < -2\\) hoặc \\(p > 2\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(\\lim_{n\\to\\infty}\\sqrt[n]{|u_n|} = \\frac{2}{|p|} < 1 \\Leftrightarrow |p| > 2 \\Leftrightarrow p < -2\\) hoặc \\(p > 2\\). (Tại \\(p = \\pm 2\\) chuỗi phân kỳ vì \\(\\lim |u_n| \\ne 0\\))."
  },
  {
    "id": "C4_28",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 28",
    "question": "Chuỗi số \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{pn^2+n+1}{2n^3+3}\\right)^n\\) với \\(p\\) là tham số hội tụ khi và chỉ khi",
    "options": [
      "\\(-2 \\le p < 2\\).",
      "\\(-2 < p \\le 2\\).",
      "\\(-2 < p < 2\\).",
      "\\(p \\in \\mathbb{R}\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(\\lim_{n\\to\\infty}\\sqrt[n]{|u_n|} = \\lim_{n\\to\\infty}\\left|\\frac{pn^2+n+1}{2n^3+3}\\right| = 0 < 1\\) với mọi \\(p \\in \\mathbb{R}\\) (do bậc tử là 2 nhỏ hơn bậc mẫu là 3). Vậy chuỗi hội tụ với mọi \\(p \\in \\mathbb{R}\\)."
  },
  {
    "id": "C4_29",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 29",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}(-1)^{n-1}, S_2 = \\sum_{n=1}^{+\\infty}\\frac{1}{n}\\left(\\frac{2}{5}\\right)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 2,
    "explanation": "• \\(S_1\\): \\(\\lim_{n\\to\\infty}(-1)^{n-1}\\) không tồn tại (\\(\\ne 0\\)) \\(\\Rightarrow S_1\\) phân kỳ.<br>• \\(S_2\\): Theo tiêu chuẩn Cauchy, \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{2}{5} < 1 \\Rightarrow S_2\\) hội tụ."
  },
  {
    "id": "C4_30",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 30",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\frac{2^n}{n}, S_2 = \\sum_{n=1}^{+\\infty}\\frac{1}{\\sqrt{n}}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 3,
    "explanation": "• \\(S_1\\): \\(\\lim_{n\\to\\infty}\\frac{2^n}{n} = +\\infty \\ne 0 \\Rightarrow S_1\\) phân kỳ.<br>• \\(S_2\\): Chuỗi Riemann với \\(\\alpha = \\frac{1}{2} \\le 1 \\Rightarrow S_2\\) phân kỳ."
  },
  {
    "id": "C4_31",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 31",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\frac{1}{(3n-1)^2}, S_2 = \\sum_{n=1}^{+\\infty}\\frac{\\sqrt[3]{n}}{(n+1)\\sqrt{n}}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 0,
    "explanation": "• \\(S_1\\): Bậc mẫu là \\(2 > 1 \\Rightarrow S_1\\) hội tụ.<br>• \\(S_2\\): \\(\\text{Bậc mẫu} - \\text{Bậc tử} = \\left(1 + \\frac{1}{2}\\right) - \\frac{1}{3} = \\frac{7}{6} > 1 \\Rightarrow S_2\\) hội tụ."
  },
  {
    "id": "C4_32",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 32",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\left(\\frac{n}{3n-1}\\right)^n, S_2 = \\sum_{n=1}^{+\\infty}\\left(\\frac{n+1}{2n-1}\\right)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 0,
    "explanation": "Áp dụng tiêu chuẩn Cauchy:<br>• \\(S_1\\): \\(C_1 = \\lim_{n\\to\\infty}\\frac{n}{3n-1} = \\frac{1}{3} < 1 \\Rightarrow S_1\\) hội tụ.<br>• \\(S_2\\): \\(C_2 = \\lim_{n\\to\\infty}\\frac{n+1}{2n-1} = \\frac{1}{2} < 1 \\Rightarrow S_2\\) hội tụ."
  },
  {
    "id": "C4_33",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 33",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\frac{1}{n!}, S_2 = \\sum_{n=1}^{+\\infty}\\frac{1}{(n+1)^2-1}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 0,
    "explanation": "• \\(S_1\\): Theo tiêu chuẩn D'Alembert, \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\lim_{n\\to\\infty}\\frac{1}{n+1} = 0 < 1 \\Rightarrow S_1\\) hội tụ.<br>• \\(S_2\\): \\(u_n \\sim \\frac{1}{n^2}\\) (\\(\\alpha = 2 > 1\\)) \\(\\Rightarrow S_2\\) hội tụ."
  },
  {
    "id": "C4_34",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 34",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\left(\\frac{4n}{3n+1}\\right)^n, S_2 = \\sum_{n=1}^{+\\infty}\\left(\\frac{2n+1}{3n+1}\\right)^{\\frac{n}{2}}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 2,
    "explanation": "Áp dụng tiêu chuẩn Cauchy:<br>• \\(S_1\\): \\(C_1 = \\frac{4}{3} > 1 \\Rightarrow S_1\\) phân kỳ.<br>• \\(S_2\\): \\(C_2 = \\sqrt{\\frac{2}{3}} < 1 \\Rightarrow S_2\\) hội tụ."
  },
  {
    "id": "C4_35",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 35",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\frac{n^3}{e^n}, S_2 = \\sum_{n=1}^{+\\infty}\\frac{2^{n-1}}{n^n}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 0,
    "explanation": "Áp dụng tiêu chuẩn Cauchy:<br>• \\(S_1\\): \\(C_1 = \\frac{1}{e} < 1 \\Rightarrow S_1\\) hội tụ.<br>• \\(S_2\\): \\(C_2 = \\lim_{n\\to\\infty}\\frac{2^{1-1/n}}{n} = 0 < 1 \\Rightarrow S_2\\) hội tụ."
  },
  {
    "id": "C4_36",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Câu 36",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\frac{n!}{2^n+1}, S_2 = \\sum_{n=1}^{+\\infty}\\frac{2^{n-1}}{(n+1)!}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 2,
    "explanation": "Áp dụng tiêu chuẩn D'Alembert cho từng chuỗi:<br>• \\(S_1\\): \\(L_1 = \\lim_{n\\to\\infty}\\frac{(n+1)!(2^n+1)}{n!(2^{n+1}+1)} = \\lim_{n\\to\\infty}\\frac{n+1}{2} = +\\infty > 1 \\Rightarrow S_1\\) phân kỳ.<br>• \\(S_2\\): \\(L_2 = \\lim_{n\\to\\infty}\\frac{2^n(n+1)!}{2^{n-1}(n+2)!} = \\lim_{n\\to\\infty}\\frac{2}{n+2} = 0 < 1 \\Rightarrow S_2\\) hội tụ."
  },
  {
    "id": "C4_37",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 37",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\arcsin\\frac{1}{\\sqrt{n}}, S_2 = \\sum_{n=1}^{+\\infty}\\sin\\frac{1}{n^2}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 2,
    "explanation": "Khi \\(n \\to +\\infty\\):<br>• \\(S_1\\): \\(\\arcsin\\frac{1}{\\sqrt{n}} \\sim \\frac{1}{n^{1/2}}\\) (\\(\\alpha = \\frac{1}{2} \\le 1 \\Rightarrow S_1\\) phân kỳ).<br>• \\(S_2\\): \\(\\sin\\frac{1}{n^2} \\sim \\frac{1}{n^2}\\) (\\(\\alpha = 2 > 1 \\Rightarrow S_2\\) hội tụ)."
  },
  {
    "id": "C4_38",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 38",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\ln\\left(1+\\frac{1}{n}\\right), S_2 = \\sum_{n=1}^{+\\infty}\\ln\\frac{n^2+1}{n^2}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 2,
    "explanation": "Khi \\(n \\to +\\infty\\), dùng \\(\\ln(1+u_n) \\sim u_n\\):<br>• \\(S_1\\): \\(\\ln\\left(1+\\frac{1}{n}\\right) \\sim \\frac{1}{n}\\) (\\(\\alpha = 1 \\le 1 \\Rightarrow S_1\\) phân kỳ).<br>• \\(S_2\\): \\(\\ln\\left(1+\\frac{1}{n^2}\\right) \\sim \\frac{1}{n^2}\\) (\\(\\alpha = 2 > 1 \\Rightarrow S_2\\) hội tụ)."
  },
  {
    "id": "C4_39",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Câu 39",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=2}^{+\\infty}\\frac{1}{\\ln n}, S_2 = \\sum_{n=2}^{+\\infty}\\frac{1}{n\\ln n}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 3,
    "explanation": "• \\(S_1\\): Với \\(n \\ge 2\\), \\(\\ln n < n \\Rightarrow \\frac{1}{\\ln n} > \\frac{1}{n}\\), mà \\(\\sum\\frac{1}{n}\\) phân kỳ nên \\(S_1\\) phân kỳ.<br>• \\(S_2\\): Chuỗi Bertrand \\(\\sum\\frac{1}{n(\\ln n)^p}\\) có \\(p = 1 \\le 1\\) nên \\(S_2\\) phân kỳ."
  },
  {
    "id": "C4_40",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Câu 40",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=2}^{+\\infty}\\frac{1}{n\\ln^2 n}, S_2 = \\sum_{n=10}^{+\\infty}\\frac{1}{n\\ln n\\cdot\\ln(\\ln n)}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 1,
    "explanation": "Theo tiêu chuẩn tích phân Cauchy:<br>• \\(S_1\\): \\(\\int_2^{+\\infty}\\frac{dx}{x\\ln^2 x} = \\left.-\\frac{1}{\\ln x}\\right|_2^{+\\infty} = \\frac{1}{\\ln 2}\\) (hữu hạn) \\(\\Rightarrow S_1\\) hội tụ.<br>• \\(S_2\\): \\(\\int_{10}^{+\\infty}\\frac{dx}{x\\ln x\\ln(\\ln x)} = \\left.\\ln(\\ln(\\ln x))\\right|_{10}^{+\\infty} = +\\infty \\Rightarrow S_2\\) phân kỳ."
  },
  {
    "id": "C4_41",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 41",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=2}^{+\\infty}\\frac{1}{\\sqrt{n}\\ln n}, S_2 = \\sum_{n=2}^{+\\infty}\\frac{1}{n\\ln n + \\sqrt{\\ln^3 n}}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 3,
    "explanation": "• \\(S_1\\): Bậc của \\(n\\) ở mẫu là \\(\\frac{1}{2} < 1\\) nên \\(\\frac{1}{\\sqrt{n}\\ln n} > \\frac{1}{n} \\Rightarrow S_1\\) phân kỳ.<br>• \\(S_2\\): Khi \\(n \\to \\infty\\), \\(n\\ln n + \\sqrt{\\ln^3 n} \\sim n\\ln n\\), mà \\(\\sum\\frac{1}{n\\ln n}\\) phân kỳ \\(\\Rightarrow S_2\\) phân kỳ."
  },
  {
    "id": "C4_42",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 42",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\frac{2^n n!}{n^n}, S_2 = \\sum_{n=1}^{+\\infty}\\frac{3^n n!}{n^n}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 1,
    "explanation": "Xét chuỗi tổng quát \\(\\sum\\frac{a^n n!}{n^n}\\) theo tiêu chuẩn D'Alembert:<br>\\(D = \\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\lim_{n\\to\\infty}\\frac{a}{\\left(1+\\frac{1}{n}\\right)^n} = \\frac{a}{e}\\).<br>• Với \\(S_1\\) (\\(a = 2 < e \\approx 2,718\\)): \\(D = \\frac{2}{e} < 1 \\Rightarrow S_1\\) hội tụ.<br>• Với \\(S_2\\) (\\(a = 3 > e\\)): \\(D = \\frac{3}{e} > 1 \\Rightarrow S_2\\) phân kỳ."
  },
  {
    "id": "C4_43",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 43",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\left(1 - \\cos\\frac{\\pi}{n}\\right), S_2 = \\sum_{n=1}^{+\\infty}\\frac{n!}{n^n}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 0,
    "explanation": "• \\(S_1\\): Khi \\(n \\to +\\infty\\), \\(1 - \\cos\\frac{\\pi}{n} \\sim \\frac{\\pi^2}{2n^2}\\) (\\(\\alpha = 2 > 1 \\Rightarrow S_1\\) hội tụ).<br>• \\(S_2\\): Theo D'Alembert, \\(D = \\frac{1}{e} < 1 \\Rightarrow S_2\\) hội tụ."
  },
  {
    "id": "C4_44",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 44",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\frac{e^n n!}{n^n}, S_2 = \\sum_{n=1}^{+\\infty}\\left(\\frac{3n^2+n+2}{5n^2+2n+1}\\right)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ.",
      "\\(S_1\\) hội tụ, \\(S_2\\) phân kỳ.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 2,
    "explanation": "• \\(S_1\\): Ta có \\(\\frac{u_{n+1}}{u_n} = \\frac{e}{(1+1/n)^n} > 1\\) (vì \\((1+1/n)^n < e\\)), suy ra \\(u_n\\) là dãy tăng nên \\(\\lim_{n\\to\\infty} u_n \\ne 0 \\Rightarrow S_1\\) phân kỳ.<br>• \\(S_2\\): Theo tiêu chuẩn Cauchy, \\(C = \\frac{3}{5} < 1 \\Rightarrow S_2\\) hội tụ."
  },
  {
    "id": "C4_45",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 45",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}\\frac{(-1)^{n-1}}{2n-1}, S_2 = \\sum_{n=1}^{+\\infty}\\frac{(-1)^{n-1}}{n^2}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ tuyệt đối.",
      "\\(S_1\\) bán hội tụ, \\(S_2\\) hội tụ tuyệt đối.",
      "\\(S_1\\) hội tụ tuyệt đối, \\(S_2\\) bán hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 1,
    "explanation": "• \\(S_1\\): Chuỗi đan dấu có bậc mẫu \\(\\alpha = 1 \\in (0;1]\\) nên \\(S_1\\) bán hội tụ.<br>• \\(S_2\\): Chuỗi đan dấu có bậc mẫu \\(\\alpha = 2 > 1\\) nên \\(S_2\\) hội tụ tuyệt đối."
  },
  {
    "id": "C4_46",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 46",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}(-1)^{n-1}\\frac{n}{6n-5}, S_2 = \\sum_{n=1}^{+\\infty}(-1)^{n-1}\\frac{2n+1}{n(n+1)}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ tuyệt đối.",
      "\\(S_1\\) phân kỳ, \\(S_2\\) bán hội tụ.",
      "\\(S_1\\) hội tụ tuyệt đối, \\(S_2\\) bán hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 1,
    "explanation": "• \\(S_1\\): \\(\\lim_{n\\to\\infty}\\frac{n}{6n-5} = \\frac{1}{6} \\ne 0 \\Rightarrow S_1\\) phân kỳ theo điều kiện cần.<br>• \\(S_2\\): \\(\\text{Bậc mẫu} - \\text{Bậc tử} = 2 - 1 = 1 \\in (0;1] \\Rightarrow S_2\\) bán hội tụ."
  },
  {
    "id": "C4_47",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 47",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}(-1)^{n-1}\\frac{n}{2^n}, S_2 = \\sum_{n=1}^{+\\infty}(-1)^{n-1}\\frac{n+3}{n\\sqrt{n+1}-1}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ tuyệt đối.",
      "\\(S_1\\) bán hội tụ, \\(S_2\\) hội tụ tuyệt đối.",
      "\\(S_1\\) hội tụ tuyệt đối, \\(S_2\\) bán hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 2,
    "explanation": "• \\(S_1\\): Chuỗi trị tuyệt đối \\(\\sum\\frac{n}{2^n}\\) hội tụ theo tiêu chuẩn Cauchy (\\(C = \\frac{1}{2} < 1\\)) \\(\\Rightarrow S_1\\) hội tụ tuyệt đối.<br>• \\(S_2\\): \\(\\text{Bậc mẫu} - \\text{Bậc tử} = \\frac{3}{2} - 1 = \\frac{1}{2} \\in (0;1] \\Rightarrow S_2\\) bán hội tụ."
  },
  {
    "id": "C4_48",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 48",
    "question": "Cho hai chuỗi số \\(S_1 = \\sum_{n=1}^{+\\infty}(-1)^{n-1}\\frac{\\ln n}{n}, S_2 = \\sum_{n=1}^{+\\infty}(-1)^{n-1}\\tan\\frac{1}{n\\sqrt{n}}\\). Chọn khẳng định đúng.",
    "options": [
      "\\(S_1, S_2\\) cùng hội tụ tuyệt đối.",
      "\\(S_1\\) bán hội tụ, \\(S_2\\) hội tụ tuyệt đối.",
      "\\(S_1\\) hội tụ tuyệt đối, \\(S_2\\) bán hội tụ.",
      "\\(S_1, S_2\\) cùng phân kỳ."
    ],
    "correct": 1,
    "explanation": "• \\(S_1\\): Dãy \\(\\frac{\\ln n}{n}\\) giảm về \\(0\\) khi \\(n \\ge 3\\) nên \\(S_1\\) hội tụ theo Leibnitz; nhưng \\(\\sum\\frac{\\ln n}{n}\\) phân kỳ (vì \\(\\frac{\\ln n}{n} > \\frac{1}{n}\\)) \\(\\Rightarrow S_1\\) bán hội tụ.<br>• \\(S_2\\): \\(\\left|\\tan\\frac{1}{n\\sqrt{n}}\\right| \\sim \\frac{1}{n^{3/2}}\\) (\\(\\alpha = \\frac{3}{2} > 1\\)) \\(\\Rightarrow S_2\\) hội tụ tuyệt đối."
  },
  {
    "id": "C4_49",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 49",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{n}{3^n+1}(x-1)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\([-1;3]\\).",
      "\\((-1;3]\\).",
      "\\((-2;4)\\).",
      "\\([-2;4]\\)."
    ],
    "correct": 2,
    "explanation": "• Tâm hội tụ \\(x_0 = 1\\). Hệ số \\(a_n = \\frac{n}{3^n+1} \\Rightarrow \\rho = \\lim_{n\\to\\infty}\\sqrt[n]{|a_n|} = \\frac{1}{3} \\Rightarrow R = 3\\).<br>• Khoảng hội tụ: \\((1-3; 1+3) = (-2; 4)\\).<br>• Tại \\(x = -2\\) và \\(x = 4\\): \\(|u_n| = \\frac{n\\cdot 3^n}{3^n+1} \\to +\\infty \\ne 0\\) (phân kỳ tại cả hai đầu mút). Vậy miền hội tụ là \\((-2; 4)\\)."
  },
  {
    "id": "C4_50",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 50",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{n!}{3^n+1}(x-2)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\([-1;5]\\).",
      "\\((-1;5]\\).",
      "\\((-1;5)\\).",
      "\\(\\{2\\}\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(\\rho = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n\\to\\infty}(n+1)\\frac{3^n+1}{3^{n+1}+1} = +\\infty \\Rightarrow\\) Bán kính hội tụ \\(R = 0\\).<br>Vậy chuỗi chỉ hội tụ tại tâm \\(x = 2\\), tức miền hội tụ là \\(\\{2\\}\\)."
  },
  {
    "id": "C4_51",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 51",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{3^n+2}{n!}(x-3)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\([0;6]\\).",
      "\\((-0;6]\\).",
      "\\((0;6)\\).",
      "\\(\\mathbb{R}\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(\\rho = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n\\to\\infty}\\frac{3^{n+1}+2}{(n+1)(3^n+2)} = 0 \\Rightarrow\\) Bán kính hội tụ \\(R = +\\infty\\).<br>Vậy miền hội tụ là \\(\\mathbb{R}\\)."
  },
  {
    "id": "C4_52",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 52",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{n}(x-1)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\([-1;3]\\).",
      "\\((0;2]\\).",
      "\\((0;2)\\).",
      "\\([-1;3)\\)."
    ],
    "correct": 1,
    "explanation": "• Tâm \\(x_0 = 1\\), bán kính \\(R = 1 \\Rightarrow\\) Khoảng hội tụ \\((0; 2)\\).<br>• Tại \\(x = 0\\): \\(\\sum\\frac{(-1)^n(-1)^n}{n} = \\sum\\frac{1}{n}\\) (phân kỳ).<br>• Tại \\(x = 2\\): \\(\\sum\\frac{(-1)^n}{n}\\) (hội tụ theo tiêu chuẩn Leibnitz).<br>Vậy miền hội tụ là \\((0; 2]\\)."
  },
  {
    "id": "C4_53",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 53",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{n^2+1}(x-1)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\([-1;3]\\).",
      "\\((-1;3]\\).",
      "\\((0;2)\\).",
      "\\([0;2]\\)."
    ],
    "correct": 3,
    "explanation": "• Tâm \\(x_0 = 1\\), bán kính \\(R = 1 \\Rightarrow\\) Khoảng hội tụ \\((0; 2)\\).<br>• Tại cả \\(x = 0\\) và \\(x = 2\\): \\(|u_n| = \\frac{1}{n^2+1} \\sim \\frac{1}{n^2}\\) (\\(\\alpha = 2 > 1\\)) nên chuỗi hội tụ tuyệt đối tại cả 2 đầu mút.<br>Vậy miền hội tụ là \\([0; 2]\\)."
  },
  {
    "id": "C4_54",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 54",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^{n-1}}{n 2^n}(x-5)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\([2;8]\\).",
      "\\((3;7]\\).",
      "\\((2;8)\\).",
      "\\([3;7]\\)."
    ],
    "correct": 1,
    "explanation": "• Tâm \\(x_0 = 5\\), bán kính \\(R = 2 \\Rightarrow\\) Khoảng hội tụ \\((5-2; 5+2) = (3; 7)\\).<br>• Tại \\(x = 3\\): \\(\\sum\\frac{(-1)^{n-1}(-2)^n}{n 2^n} = -\\sum\\frac{1}{n}\\) (phân kỳ).<br>• Tại \\(x = 7\\): \\(\\sum\\frac{(-1)^{n-1}2^n}{n 2^n} = \\sum\\frac{(-1)^{n-1}}{n}\\) (hội tụ theo Leibnitz).<br>Vậy miền hội tụ là \\((3; 7]\\)."
  },
  {
    "id": "C4_55",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 55",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=2}^{+\\infty}\\frac{1}{n\\ln n}(x-5)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\([2;8]\\).",
      "\\((4;6]\\).",
      "\\((2;8)\\).",
      "\\([4;6)\\)."
    ],
    "correct": 3,
    "explanation": "• Tâm \\(x_0 = 5\\), bán kính \\(R = 1 \\Rightarrow\\) Khoảng hội tụ \\((4; 6)\\).<br>• Tại \\(x = 4\\): \\(\\sum\\frac{(-1)^n}{n\\ln n}\\) (chuỗi đan dấu hội tụ theo tiêu chuẩn Leibnitz).<br>• Tại \\(x = 6\\): \\(\\sum\\frac{1}{n\\ln n}\\) (chuỗi dương Bertrand với \\(p = 1 \\le 1\\) nên phân kỳ).<br>Vậy miền hội tụ là \\([4; 6)\\)."
  },
  {
    "id": "C4_56",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 56",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{n+1}{3n}\\right)^n (x-5)^n\\). Chọn khẳng định đúng.",
    "options": [
      "\\([3;7]\\).",
      "\\((3;7]\\).",
      "\\((2;8)\\).",
      "\\([2;8]\\)."
    ],
    "correct": 2,
    "explanation": "• Tâm \\(x_0 = 5\\), \\(\\rho = \\lim_{n\\to\\infty}\\frac{n+1}{3n} = \\frac{1}{3} \\Rightarrow R = 3 \\Rightarrow\\) Khoảng hội tụ \\((5-3; 5+3) = (2; 8)\\).<br>• Tại \\(x = 2\\) và \\(x = 8\\): \\(|u_n| = \\left(\\frac{n+1}{n}\\right)^n = \\left(1+\\frac{1}{n}\\right)^n \\to e \\ne 0\\) (phân kỳ tại cả hai đầu mút).<br>Vậy miền hội tụ là \\((2; 8)\\)."
  },
  {
    "id": "C4_57",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 57",
    "question": "Cho chuỗi lũy thừa \\(S = \\sum_{n=1}^{+\\infty}(-1)^n(n+2)^2 x^n\\) với hai mệnh đề:<br>(a) \\(S\\) hội tụ tuyệt đối khi \\(-1 < x < 1\\)<br>(b) \\(S\\) phân kỳ khi \\(|x| \\ge 1\\)<br>Khẳng định nào sau đây đúng?",
    "options": [
      "(a), (b) đều đúng.",
      "(a) đúng, (b) sai.",
      "(a) sai, (b) đúng.",
      "(a), (b) đều sai."
    ],
    "correct": 0,
    "explanation": "Bán kính hội tụ \\(R = \\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right| = 1\\).<br>• Trong khoảng \\((-1; 1)\\), chuỗi lũy thừa luôn hội tụ tuyệt đối \\(\\Rightarrow\\) (a) đúng.<br>• Khi \\(|x| \\ge 1\\), \\(|u_n| = (n+2)^2|x|^n \\ge (n+2)^2 \\to +\\infty \\ne 0\\) nên \\(S\\) phân kỳ \\(\\Rightarrow\\) (b) đúng."
  },
  {
    "id": "C4_58",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 58",
    "question": "Cho chuỗi lũy thừa \\(S = \\sum_{n=1}^{+\\infty}\\frac{x^n}{n}\\) với hai mệnh đề:<br>(a) \\(S\\) hội tụ tuyệt đối khi \\(-1 < x < 1\\)<br>(b) \\(S\\) bán hội tụ khi \\(x = -1\\)<br>Khẳng định nào sau đây đúng?",
    "options": [
      "(a), (b) đều đúng.",
      "(a) đúng, (b) sai.",
      "(a) sai, (b) đúng.",
      "(a), (b) đều sai."
    ],
    "correct": 0,
    "explanation": "• Bán kính hội tụ \\(R = 1\\), nên \\(S\\) hội tụ tuyệt đối khi \\(-1 < x < 1\\) \\(\\Rightarrow\\) (a) đúng.<br>• Khi \\(x = -1\\), \\(S = \\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{n}\\) là chuỗi đan dấu bán hội tụ \\(\\Rightarrow\\) (b) đúng."
  },
  {
    "id": "C4_59",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 59",
    "question": "Cho chuỗi lũy thừa \\(S = \\sum_{n=1}^{+\\infty}\\frac{x^n}{n}\\) với hai mệnh đề:<br>(a) \\(S\\) hội tụ tuyệt đối khi \\(-1 < x < 1\\)<br>(b) \\(S\\) bán hội tụ khi \\(x = 1\\)<br>Khẳng định nào sau đây đúng?",
    "options": [
      "(a), (b) đều đúng.",
      "(a) đúng, (b) sai.",
      "(a) sai, (b) đúng.",
      "(a), (b) đều sai."
    ],
    "correct": 1,
    "explanation": "• (a) đúng vì \\(R = 1\\).<br>• Khi \\(x = 1\\), \\(S = \\sum_{n=1}^{+\\infty}\\frac{1}{n}\\) là chuỗi điều hòa <b>phân kỳ</b> chứ không phải bán hội tụ \\(\\Rightarrow\\) (b) sai."
  },
  {
    "id": "C4_60",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 60",
    "question": "Cho chuỗi lũy thừa \\(S = \\sum_{n=1}^{+\\infty}\\frac{x^n}{n^2}\\) với hai mệnh đề:<br>(a) \\(S\\) hội tụ tuyệt đối khi \\(-1 \\le x \\le 1\\)<br>(b) \\(S\\) phân kỳ khi và chỉ khi \\(x < -1\\)<br>Chọn khẳng định đúng nhất.",
    "options": [
      "(a), (b) đều đúng.",
      "(a) đúng, (b) sai.",
      "(a) sai, (b) đúng.",
      "(a), (b) đều sai."
    ],
    "correct": 1,
    "explanation": "• Với \\(-1 \\le x \\le 1\\): \\(\\left|\\frac{x^n}{n^2}\\right| \\le \\frac{1}{n^2}\\) mà \\(\\sum\\frac{1}{n^2}\\) hội tụ nên \\(S\\) hội tụ tuyệt đối trên \\([-1; 1]\\) \\(\\Rightarrow\\) (a) đúng.<br>• \\(S\\) phân kỳ khi và chỉ khi \\(|x| > 1\\) (tức \\(x < -1\\) hoặc \\(x > 1\\)), nên (b) thiếu trường hợp \\(x > 1\\) \\(\\Rightarrow\\) (b) sai."
  },
  {
    "id": "C4_61",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Câu 61",
    "question": "Cho chuỗi lũy thừa \\(S = \\sum_{n=1}^{+\\infty}\\frac{x^n}{n^2}\\) với hai mệnh đề:<br>(a) \\(S\\) hội tụ tuyệt đối khi \\(-1 \\le x \\le 1\\)<br>(b) \\(S\\) phân kỳ khi và chỉ khi \\(x > 1\\)<br>Chọn khẳng định đúng nhất.",
    "options": [
      "(a), (b) đều đúng.",
      "(a) đúng, (b) sai.",
      "(a) sai, (b) đúng.",
      "(a), (b) đều sai."
    ],
    "correct": 1,
    "explanation": "• (a) đúng vì trên \\([-1; 1]\\) chuỗi hội tụ tuyệt đối.<br>• (b) sai vì chuỗi phân kỳ khi và chỉ khi \\(x > 1\\) hoặc \\(x < -1\\)."
  },
  {
    "id": "C4_TL01",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.1",
    "question": "Xét sự hội tụ và tính tổng (nếu hội tụ) của chuỗi số \\(\\frac{1}{1\\cdot 3} + \\frac{1}{3\\cdot 5} + \\frac{1}{5\\cdot 7} + \\cdots\\).",
    "options": [
      "Hội tụ và có tổng bằng \\(\\frac{1}{2}\\).",
      "Hội tụ và có tổng bằng \\(1\\).",
      "Hội tụ và có tổng bằng \\(\\frac{1}{4}\\).",
      "Phân kỳ."
    ],
    "correct": 0,
    "explanation": "Số hạng tổng quát \\(u_n = \\frac{1}{(2n-1)(2n+1)} = \\frac{1}{2}\\left(\\frac{1}{2n-1}-\\frac{1}{2n+1}\\right)\\).<br>Tổng riêng thứ \\(N\\): \\(S_N = \\frac{1}{2}\\left(1 - \\frac{1}{2N+1}\\right) \\to \\frac{1}{2}\\) khi \\(N\\to\\infty\\). Vậy chuỗi hội tụ có tổng là \\(\\frac{1}{2}\\)."
  },
  {
    "id": "C4_TL02",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.2",
    "question": "Xét sự hội tụ và tính tổng (nếu hội tụ) của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\left(\\sqrt{n+2}-2\\sqrt{n+1}+\\sqrt{n}\\right)\\).",
    "options": [
      "Phân kỳ.",
      "Hội tụ và có tổng bằng \\(1-\\sqrt{2}\\).",
      "Hội tụ và có tổng bằng \\(\\sqrt{2}-1\\).",
      "Hội tụ và có tổng bằng \\(0\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(a_n = \\sqrt{n+1}-\\sqrt{n} \\Rightarrow u_n = a_{n+1} - a_n\\).<br>Tổng riêng \\(S_N = a_{N+1} - a_1 = \\left(\\sqrt{N+2}-\\sqrt{N+1}\\right) - (\\sqrt{2}-1) = \\frac{1}{\\sqrt{N+2}+\\sqrt{N+1}} + 1 - \\sqrt{2}\\).<br>Khi \\(N\\to\\infty\\), \\(S_N \\to 1 - \\sqrt{2}\\). Vậy chuỗi hội tụ và có tổng là \\(1-\\sqrt{2}\\)."
  },
  {
    "id": "C4_TL03",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.3",
    "question": "Xét sự hội tụ của chuỗi số dương \\(\\sum_{n=1}^{+\\infty}\\frac{\\ln n}{n^3+n^2+2}\\).",
    "options": [
      "Phân kỳ, vì bị chặn dưới bởi \\(\\frac{1}{n}\\) khi \\(n\\) lớn.",
      "Phân kỳ, vì bị chặn dưới bởi \\(\\frac{1}{n^2}\\) khi \\(n\\) lớn.",
      "Hội tụ, vì bị chặn trên bởi \\(\\frac{1}{n^2}\\) khi \\(n\\) lớn.",
      "Hội tụ, vì bị chặn trên bởi \\(\\frac{1}{n}\\) khi \\(n\\) lớn."
    ],
    "correct": 2,
    "explanation": "Với mọi \\(n\\ge 2\\), \\(0 < \\ln n < n\\), suy ra \\(0 \\le \\frac{\\ln n}{n^3+n^2+2} < \\frac{n}{n^3} = \\frac{1}{n^2}\\).<br>Vì chuỗi điều hòa suy rộng \\(\\sum_{n=1}^{+\\infty}\\frac{1}{n^2}\\) hội tụ (\\(\\alpha = 2 > 1\\)) nên chuỗi đã cho hội tụ."
  },
  {
    "id": "C4_TL04",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.4",
    "question": "Xét sự hội tụ của chuỗi số dương \\(\\sum_{n=2}^{+\\infty}\\frac{n\\ln n}{n^2-1}\\).",
    "options": [
      "Hội tụ, vì bị chặn trên bởi \\(\\frac{1}{n^2}\\) khi \\(n\\) lớn.",
      "Hội tụ, vì bị chặn trên bởi \\(\\frac{1}{n^{3/2}}\\) khi \\(n\\) lớn.",
      "Phân kỳ, vì \\(\\lim_{n\\to\\infty} u_n = +\\infty \\ne 0\\).",
      "Phân kỳ, vì bị chặn dưới bởi \\(\\frac{1}{n}\\) khi \\(n\\) lớn."
    ],
    "correct": 3,
    "explanation": "Với \\(n\\ge 3\\), \\(\\ln n > 1\\) và \\(n^2-1 < n^2\\), nên \\(\\frac{n\\ln n}{n^2-1} > \\frac{n\\cdot 1}{n^2} = \\frac{1}{n}\\).<br>Do chuỗi điều hòa \\(\\sum\\frac{1}{n}\\) phân kỳ nên chuỗi đã cho phân kỳ."
  },
  {
    "id": "C4_TL05",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.5",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{n^n}{(n+1)^n\\cdot 2^n}\\).",
    "options": [
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{1}{2}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{1}{2}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{1}{2e}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(C = \\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\lim_{n\\to\\infty}\\frac{n}{2(n+1)} = \\frac{1}{2} < 1\\).<br>Vậy chuỗi số đã cho hội tụ."
  },
  {
    "id": "C4_TL06",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.6",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{3\\cdot 5\\cdot 7\\cdots(2n+1)}{2\\cdot 5\\cdot 8\\cdots(3n-1)}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{3}{2}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{2}{3}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{2}{3}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{1}{3}\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng tiêu chuẩn D'Alembert: \\(D = \\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\lim_{n\\to\\infty}\\frac{2n+3}{3n+2} = \\frac{2}{3} < 1\\).<br>Vậy chuỗi số hội tụ."
  },
  {
    "id": "C4_TL07",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.7",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{3^n\\cdot n!}{n^n}\\).",
    "options": [
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{e}{3}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{3}{e}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{3}{e}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = 3e\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng tiêu chuẩn D'Alembert: \\(\\frac{u_{n+1}}{u_n} = \\frac{3^{n+1}(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{3^n n!} = \\frac{3}{\\left(1+\\frac{1}{n}\\right)^n} \\to \\frac{3}{e} \\approx 1,1036 > 1\\).<br>Vậy chuỗi số phân kỳ."
  },
  {
    "id": "C4_TL08",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.8",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{1}{2^n}\\left(1+\\frac{1}{n+1}\\right)^{n^2}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e}{2}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{1}{2}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e}{2}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e^2}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(C = \\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\lim_{n\\to\\infty}\\frac{1}{2}\\left(1+\\frac{1}{n+1}\\right)^n = \\frac{e}{2} \\approx 1,359 > 1\\).<br>Vậy chuỗi số phân kỳ."
  },
  {
    "id": "C4_TL09",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.9",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\left(\\tan\\frac{1}{3n} - \\sin\\frac{1}{3n}\\right)\\).",
    "options": [
      "Phân kỳ, vì \\(u_n \\sim \\frac{1}{3n}\\).",
      "Hội tụ, vì \\(u_n \\sim \\frac{1}{54n^3}\\).",
      "Phân kỳ, vì \\(u_n \\sim \\frac{1}{54n^3}\\).",
      "Hội tụ, vì \\(u_n \\sim \\frac{1}{18n^2}\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(n\\to\\infty\\), \\(\\frac{1}{3n}\\to 0\\), sử dụng tương đương \\(\\tan t - \\sin t = \\tan t(1-\\cos t) \\sim \\frac{t^3}{2}\\):<br>\\(u_n \\sim \\frac{1}{2}\\left(\\frac{1}{3n}\\right)^3 = \\frac{1}{54n^3}\\). Do \\(\\alpha = 3 > 1\\) nên chuỗi hội tụ."
  },
  {
    "id": "C4_TL10",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.10",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\ln\\left(1+\\frac{1}{n\\sqrt{n}}\\right)\\).",
    "options": [
      "Phân kỳ, vì \\(u_n \\sim \\frac{1}{n^{1/2}}\\).",
      "Phân kỳ, vì \\(u_n \\sim \\frac{1}{n}\\).",
      "Hội tụ, vì \\(u_n \\sim \\frac{1}{n^{3/2}}\\).",
      "Hội tụ, vì \\(u_n \\sim \\frac{1}{n^2}\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(n\\to\\infty\\), \\(\\frac{1}{n\\sqrt{n}}\\to 0 \\Rightarrow u_n = \\ln\\left(1+\\frac{1}{n^{3/2}}\\right) \\sim \\frac{1}{n^{3/2}}\\).<br>Do \\(\\sum\\frac{1}{n^{3/2}}\\) hội tụ (\\(\\alpha = \\frac{3}{2} > 1\\)) nên chuỗi đã cho hội tụ."
  },
  {
    "id": "C4_TL11",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.11",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{(n+1)^{n^2}}{n^{n^2}\\cdot 3^n}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e}{3}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{3}{e}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{1}{3}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e}{3}\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(\\sqrt[n]{u_n} = \\frac{1}{3}\\left(\\frac{n+1}{n}\\right)^n = \\frac{1}{3}\\left(1+\\frac{1}{n}\\right)^n \\to \\frac{e}{3} \\approx 0,906 < 1\\).<br>Vậy chuỗi số hội tụ."
  },
  {
    "id": "C4_TL12",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.12",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{\\ln(n+1)}{n^3}\\).",
    "options": [
      "Hội tụ, vì bị chặn trên bởi \\(\\frac{1}{n^2}\\) khi \\(n\\) lớn.",
      "Phân kỳ, vì bị chặn dưới bởi \\(\\frac{1}{n}\\) khi \\(n\\) lớn.",
      "Phân kỳ, vì bị chặn dưới bởi \\(\\frac{1}{n^2}\\) khi \\(n\\) lớn.",
      "Hội tụ, vì bị chặn trên bởi \\(\\frac{1}{n}\\) khi \\(n\\) lớn."
    ],
    "correct": 0,
    "explanation": "Ta có \\(0 < \\ln(n+1) < n\\) với mọi \\(n\\ge 1\\), nên \\(0 < u_n < \\frac{1}{n^2}\\).<br>Mà \\(\\sum\\frac{1}{n^2}\\) hội tụ (\\(\\alpha = 2 > 1\\)), suy ra chuỗi đã cho hội tụ."
  },
  {
    "id": "C4_TL13",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.13",
    "question": "Tìm tất cả các giá trị thực của tham số \\(p\\) để chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{1}{n}\\ln\\left(1+\\frac{1}{n^p}\\right)\\) hội tụ.",
    "options": [
      "\\(p > 1\\).",
      "\\(p > 0\\).",
      "\\(p \\ge 1\\).",
      "\\(p \\in \\mathbb{R}\\)."
    ],
    "correct": 1,
    "explanation": "• Với \\(p > 0\\): khi \\(n\\to\\infty\\), \\(\\frac{1}{n^p}\\to 0 \\Rightarrow u_n \\sim \\frac{1}{n}\\cdot\\frac{1}{n^p} = \\frac{1}{n^{p+1}}\\). Chuỗi hội tụ \\(\\Leftrightarrow p + 1 > 1 \\Leftrightarrow p > 0\\).<br>• Với \\(p = 0\\): \\(u_n = \\frac{\\ln 2}{n}\\) phân kỳ.<br>• Với \\(p < 0\\): \\(\\ln(1+n^{|p|}) > \\ln 2\\), nên \\(u_n > \\frac{\\ln 2}{n}\\) phân kỳ. Vậy điều kiện cần và đủ là \\(p > 0\\)."
  },
  {
    "id": "C4_TL14",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.14",
    "question": "Tìm tất cả các giá trị thực của \\(k\\) để chuỗi Bertrand \\(\\sum_{n=2}^{+\\infty}\\frac{1}{n\\ln^k n}\\) hội tụ.",
    "options": [
      "\\(k > 0\\).",
      "\\(k \\ge 1\\).",
      "\\(k > 1\\).",
      "\\(k \\in \\mathbb{R}\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng tiêu chuẩn tích phân cho \\(f(x) = \\frac{1}{x\\ln^k x}\\) trên \\([2;+\\infty)\\): \\(\\int_2^{+\\infty}\\frac{dx}{x\\ln^k x} = \\int_{\\ln 2}^{+\\infty}\\frac{du}{u^k}\\).<br>Tích phân này (và do đó chuỗi đã cho) hội tụ khi và chỉ khi \\(k > 1\\)."
  },
  {
    "id": "C4_TL15",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.15",
    "question": "Xét sự hội tụ của chuỗi đan dấu \\(\\sum_{n=2}^{+\\infty}(-1)^n\\frac{n}{n^2-1}\\).",
    "options": [
      "Hội tụ tuyệt đối.",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz.",
      "Bán hội tụ (hội tụ tương đối)."
    ],
    "correct": 3,
    "explanation": "• Xét chuỗi trị tuyệt đối \\(\\sum_{n=2}^{+\\infty}\\frac{n}{n^2-1}\\): do \\(\\frac{n}{n^2-1} \\sim \\frac{1}{n}\\) (\\(\\alpha = 1 \\le 1\\)) nên chuỗi phân kỳ.<br>• Xét tiêu chuẩn Leibnitz: \\(v_n = \\frac{n}{n^2-1}\\) dương, đơn điệu giảm với \\(n\\ge 2\\) và \\(\\lim_{n\\to\\infty} v_n = 0\\), nên chuỗi hội tụ.<br>Vậy chuỗi bán hội tụ."
  },
  {
    "id": "C4_TL16",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.16",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}(-1)^n\\left(\\frac{3n+2}{2n+7}\\right)^n\\).",
    "options": [
      "Phân kỳ do vi phạm điều kiện cần.",
      "Bán hội tụ (hội tụ tương đối).",
      "Hội tụ tuyệt đối.",
      "Phân kỳ do không thỏa tính giảm của Leibnitz."
    ],
    "correct": 0,
    "explanation": "Ta có \\(\\lim_{n\\to\\infty}|u_n| = \\lim_{n\\to\\infty}\\left(\\frac{3n+2}{2n+7}\\right)^n = +\\infty \\ne 0\\) (vì cơ số \\(\\to \\frac{3}{2} > 1\\)).<br>Vi phạm điều kiện cần để chuỗi hội tụ, nên chuỗi phân kỳ."
  },
  {
    "id": "C4_TL17",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.17",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}(-1)^n\\frac{3^n}{n^3}\\).",
    "options": [
      "Hội tụ tuyệt đối.",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do không thỏa tính giảm của Leibnitz."
    ],
    "correct": 1,
    "explanation": "Ta có \\(\\lim_{n\\to\\infty}|u_n| = \\lim_{n\\to\\infty}\\frac{3^n}{n^3} = +\\infty \\ne 0\\) (hàm mũ \\(3^n\\) tăng nhanh hơn lũy thừa \\(n^3\\)).<br>Vậy chuỗi phân kỳ theo điều kiện cần."
  },
  {
    "id": "C4_TL18",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 1.18",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}(-1)^n\\left(\\frac{n}{n+1}\\right)^n\\).",
    "options": [
      "Bán hội tụ (hội tụ tương đối).",
      "Hội tụ tuyệt đối.",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Phân kỳ do không thỏa tính giảm của Leibnitz."
    ],
    "correct": 2,
    "explanation": "Ta có \\(\\lim_{n\\to\\infty}|u_n| = \\lim_{n\\to\\infty}\\left(1 - \\frac{1}{n+1}\\right)^n = \\frac{1}{e} \\ne 0\\).<br>Do đó \\(u_n \\not\\to 0\\), vi phạm điều kiện cần nên chuỗi phân kỳ."
  },
  {
    "id": "C4_TL19",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 2.1",
    "question": "Xét tính hội tụ tuyệt đối / tương đối của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{\\cos(n\\pi)}{(n+1)(n+2)}\\).",
    "options": [
      "Hội tụ tuyệt đối.",
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 0,
    "explanation": "Vì \\(\\cos(n\\pi) = (-1)^n\\), ta có \\(|u_n| = \\frac{1}{(n+1)(n+2)} \\sim \\frac{1}{n^2}\\).<br>Do \\(\\sum\\frac{1}{n^2}\\) hội tụ (\\(\\alpha = 2 > 1\\)) nên chuỗi đã cho hội tụ tuyệt đối."
  },
  {
    "id": "C4_TL20",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 2.2",
    "question": "Xét tính hội tụ tuyệt đối / tương đối của chuỗi số \\(\\sum_{n=1}^{+\\infty}(-1)^{n-1}\\frac{2^n}{n!}\\).",
    "options": [
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Hội tụ tuyệt đối.",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 2,
    "explanation": "Xét chuỗi trị tuyệt đối \\(\\sum_{n=1}^{+\\infty}\\frac{2^n}{n!}\\). Theo tiêu chuẩn D'Alembert: \\(\\lim_{n\\to\\infty}\\frac{2^{n+1}/(n+1)!}{2^n/n!} = \\lim_{n\\to\\infty}\\frac{2}{n+1} = 0 < 1\\).<br>Vậy \\(\\sum |u_n|\\) hội tụ, tức chuỗi ban đầu hội tụ tuyệt đối."
  },
  {
    "id": "C4_TL21",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 2.3",
    "question": "Xét tính hội tụ tuyệt đối / tương đối của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{n\\ln(n^2+1)}\\).",
    "options": [
      "Hội tụ tuyệt đối.",
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 1,
    "explanation": "• Chuỗi trị tuyệt đối \\(\\sum_{n=1}^{+\\infty}\\frac{1}{n\\ln(n^2+1)}\\): với \\(n\\ge 2\\), \\(\\ln(n^2+1) < \\ln(2n^2) < 3\\ln n\\), nên \\(\\frac{1}{n\\ln(n^2+1)} > \\frac{1}{3n\\ln n}\\) (chuỗi Bertrand với \\(k=1\\) phân kỳ). Vậy chuỗi không hội tụ tuyệt đối.<br>• Theo tiêu chuẩn Leibnitz: \\(v_n = \\frac{1}{n\\ln(n^2+1)}\\) giảm nghiêm ngặt về \\(0\\), nên chuỗi hội tụ.<br>Kết luận: Bán hội tụ."
  },
  {
    "id": "C4_TL22",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 2.4",
    "question": "Xét tính hội tụ tuyệt đối / tương đối của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\sin\\frac{\\pi n^2}{n+1}\\).",
    "options": [
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz.",
      "Hội tụ tuyệt đối.",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Bán hội tụ (hội tụ tương đối)."
    ],
    "correct": 3,
    "explanation": "Biến đổi: \\(\\frac{\\pi n^2}{n+1} = \\pi\\left(n-1 + \\frac{1}{n+1}\\right) = (n-1)\\pi + \\frac{\\pi}{n+1}\\).<br>Do đó \\(u_n = \\sin\\left((n-1)\\pi + \\frac{\\pi}{n+1}\\right) = (-1)^{n-1}\\sin\\frac{\\pi}{n+1}\\).<br>• \\(|u_n| = \\sin\\frac{\\pi}{n+1} \\sim \\frac{\\pi}{n}\\) nên \\(\\sum|u_n|\\) phân kỳ.<br>• Với \\(n\\ge 1\\), \\(v_n = \\sin\\frac{\\pi}{n+1}\\) giảm về \\(0\\), thỏa tiêu chuẩn Leibnitz nên chuỗi hội tụ. Vậy chuỗi bán hội tụ."
  },
  {
    "id": "C4_TL23",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 2.5",
    "question": "Xét tính hội tụ tuyệt đối / tương đối của chuỗi số \\(\\sum_{n=1}^{+\\infty}(-1)^n\\left(\\frac{1+n}{n^2}\\right)\\).",
    "options": [
      "Bán hội tụ (hội tụ tương đối).",
      "Hội tụ tuyệt đối.",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 0,
    "explanation": "• \\(|u_n| = \\frac{1+n}{n^2} \\sim \\frac{1}{n}\\) (\\(\\alpha = 1 \\le 1\\)) nên \\(\\sum |u_n|\\) phân kỳ.<br>• \\(v_n = \\frac{1}{n} + \\frac{1}{n^2}\\) đơn điệu giảm về \\(0\\) nên hội tụ theo Leibnitz.<br>Vậy chuỗi bán hội tụ."
  },
  {
    "id": "C4_TL24",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 2.6",
    "question": "Xét tính hội tụ tuyệt đối / tương đối của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{\\ln(n+1)}\\).",
    "options": [
      "Phân kỳ do vi phạm điều kiện cần.",
      "Hội tụ tuyệt đối.",
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 2,
    "explanation": "• \\(\\frac{1}{\\ln(n+1)} > \\frac{1}{n+1}\\) nên \\(\\sum |u_n|\\) phân kỳ.<br>• \\(v_n = \\frac{1}{\\ln(n+1)}\\) dương, giảm nghiêm ngặt và tiến tới \\(0\\) khi \\(n\\to\\infty\\), nên theo Leibnitz chuỗi hội tụ.<br>Kết luận: Bán hội tụ."
  },
  {
    "id": "C4_TL25",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 2.7",
    "question": "Xét tính hội tụ tuyệt đối / tương đối của chuỗi số \\(\\sum_{n=1}^{+\\infty}(-1)^n\\left(\\sqrt{n+1}-\\sqrt{n-1}\\right)\\).",
    "options": [
      "Hội tụ tuyệt đối.",
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 1,
    "explanation": "Trục căn thức: \\(v_n = \\sqrt{n+1}-\\sqrt{n-1} = \\frac{2}{\\sqrt{n+1}+\\sqrt{n-1}} \\sim \\frac{1}{\\sqrt{n}}\\).<br>• \\(\\sum |u_n|\\) phân kỳ vì \\(\\alpha = \\frac{1}{2} \\le 1\\).<br>• \\(v_n\\) giảm nghiêm ngặt về \\(0\\) nên theo Leibnitz chuỗi hội tụ. Vậy chuỗi bán hội tụ."
  },
  {
    "id": "C4_TL26",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.1",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=0}^{+\\infty}\\frac{(-4)^n\\arcsin^n x}{\\pi^n(n+1)}\\).",
    "options": [
      "\\(\\left[-\\frac{\\sqrt{2}}{2}; \\frac{\\sqrt{2}}{2}\\right]\\).",
      "\\(\\left(-\\frac{\\sqrt{2}}{2}; \\frac{\\sqrt{2}}{2}\\right)\\).",
      "\\(\\left[-\\frac{\\sqrt{2}}{2}; \\frac{\\sqrt{2}}{2}\\right)\\).",
      "\\(\\left(-\\frac{\\sqrt{2}}{2}; \\frac{\\sqrt{2}}{2}\\right]\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(X = -\\frac{4}{\\pi}\\arcsin x\\), chuỗi trở thành \\(\\sum_{n=0}^{+\\infty}\\frac{X^n}{n+1}\\), có miền hội tụ là \\(-1 \\le X < 1\\) (tại \\(X=-1\\) là chuỗi đan dấu hội tụ, tại \\(X=1\\) là chuỗi điều hòa phân kỳ).<br>Giải \\(-1 \\le -\\frac{4}{\\pi}\\arcsin x < 1 \\Leftrightarrow -\\frac{\\pi}{4} < \\arcsin x \\le \\frac{\\pi}{4} \\Leftrightarrow -\\frac{\\sqrt{2}}{2} < x \\le \\frac{\\sqrt{2}}{2}\\)."
  },
  {
    "id": "C4_TL27",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.2",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{1}{n2^n}\\left(\\frac{x}{x+1}\\right)^n\\).",
    "options": [
      "\\((-\\infty; -2) \\cup \\left[-\\frac{2}{3}; +\\infty\\right)\\).",
      "\\((-\\infty; -2] \\cup \\left(-\\frac{2}{3}; +\\infty\\right)\\).",
      "\\(\\left(-2; -\\frac{2}{3}\\right]\\).",
      "\\(\\left[-2; -\\frac{2}{3}\\right)\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(X = \\frac{x}{2(x+1)}\\). Chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{X^n}{n}\\) hội tụ \\(\\Leftrightarrow -1 \\le X < 1 \\Leftrightarrow -2 \\le \\frac{x}{x+1} < 2\\).<br>• \\(\\frac{x}{x+1} + 2 \\ge 0 \\Leftrightarrow \\frac{3x+2}{x+1} \\ge 0 \\Leftrightarrow x < -1\\) hoặc \\(x \\ge -\\frac{2}{3}\\).<br>• \\(\\frac{x}{x+1} - 2 < 0 \\Leftrightarrow \\frac{-x-2}{x+1} < 0 \\Leftrightarrow x < -2\\) hoặc \\(x > -1\\).<br>Giao hai tập nghiệm: \\(x \\in (-\\infty; -2) \\cup \\left[-\\frac{2}{3}; +\\infty\\right)\\)."
  },
  {
    "id": "C4_TL28",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.3",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{(-\\ln x)^n}{2n+1}\\) (với \\(x > 0\\)).",
    "options": [
      "\\(\\left[\\frac{1}{e}; e\\right]\\).",
      "\\(\\left(\\frac{1}{e}; e\\right]\\).",
      "\\(\\left[\\frac{1}{e}; e\\right)\\).",
      "\\(\\left(\\frac{1}{e}; e\\right)\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(X = -\\ln x\\). Chuỗi \\(\\sum\\frac{X^n}{2n+1}\\) hội tụ \\(\\Leftrightarrow -1 \\le X < 1 \\Leftrightarrow -1 \\le -\\ln x < 1 \\Leftrightarrow -1 < \\ln x \\le 1 \\Leftrightarrow \\frac{1}{e} < x \\le e\\)."
  },
  {
    "id": "C4_TL29",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.4",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n n^2}{3^n}e^{nx}\\).",
    "options": [
      "\\((-\\infty; \\ln 3]\\).",
      "\\((-\\ln 3; \\ln 3)\\).",
      "\\((-\\infty; \\ln 3)\\).",
      "\\([0; \\ln 3)\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(\\lim_{n\\to\\infty}\\sqrt[n]{|u_n|} = \\lim_{n\\to\\infty}\\frac{n^{2/n} e^x}{3} = \\frac{e^x}{3} < 1 \\Leftrightarrow e^x < 3 \\Leftrightarrow x < \\ln 3\\).<br>Tại \\(x = \\ln 3\\), \\(|u_n| = n^2 \\to +\\infty \\ne 0\\) (phân kỳ). Vậy miền hội tụ là \\((-\\infty; \\ln 3)\\)."
  },
  {
    "id": "C4_TL30",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.5",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{1}{n(\\ln x)^n}\\) (với \\(x > 0,\\; x\\ne 1\\)).",
    "options": [
      "\\(\\left(0; \\frac{1}{e}\\right) \\cup (e; +\\infty)\\).",
      "\\(\\left[\\frac{1}{e}; e\\right)\\).",
      "\\(\\left(0; \\frac{1}{e}\\right] \\cup [e; +\\infty)\\).",
      "\\(\\left(0; \\frac{1}{e}\\right] \\cup (e; +\\infty)\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(X = \\frac{1}{\\ln x}\\). Chuỗi \\(\\sum\\frac{X^n}{n}\\) hội tụ \\(\\Leftrightarrow -1 \\le \\frac{1}{\\ln x} < 1\\).<br>• Nếu \\(\\ln x > 0\\): \\(\\ln x > 1 \\Leftrightarrow x > e\\).<br>• Nếu \\(\\ln x < 0\\): \\(\\ln x \\le -1 \\Leftrightarrow 0 < x \\le \\frac{1}{e}\\).<br>Vậy miền hội tụ là \\(\\left(0; \\frac{1}{e}\\right] \\cup (e; +\\infty)\\)."
  },
  {
    "id": "C4_TL31",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.6",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{n}{n+1}\\left(\\frac{x}{2x+1}\\right)^n\\).",
    "options": [
      "\\((-\\infty; -1) \\cup \\left(-\\frac{1}{3}; +\\infty\\right)\\).",
      "\\(\\left[-1; -\\frac{1}{3}\\right]\\).",
      "\\(\\left(-1; -\\frac{1}{3}\\right)\\).",
      "\\((-\\infty; -1] \\cup \\left[-\\frac{1}{3}; +\\infty\\right)\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(\\lim_{n\\to\\infty}\\sqrt[n]{|u_n|} = \\left|\\frac{x}{2x+1}\\right| < 1 \\Leftrightarrow x^2 < (2x+1)^2 \\Leftrightarrow 3x^2+4x+1 > 0 \\Leftrightarrow x < -1\\) hoặc \\(x > -\\frac{1}{3}\\).<br>Tại \\(x = -1\\) và \\(x = -\\frac{1}{3}\\), \\(|u_n| = \\frac{n}{n+1} \\to 1 \\ne 0\\) nên phân kỳ. Vậy miền hội tụ là \\((-\\infty; -1) \\cup \\left(-\\frac{1}{3}; +\\infty\\right)\\)."
  },
  {
    "id": "C4_TL32",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.7",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{1}{n^2\\ln^n x}\\) (với \\(x > 0,\\; x\\ne 1\\)).",
    "options": [
      "\\(\\left(\\frac{1}{e}; e\\right)\\).",
      "\\(\\left(0; \\frac{1}{e}\\right] \\cup [e; +\\infty)\\).",
      "\\(\\left(0; \\frac{1}{e}\\right) \\cup (e; +\\infty)\\).",
      "\\(\\left[\\frac{1}{e}; e\\right]\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(X = \\frac{1}{\\ln x}\\). Chuỗi \\(\\sum\\frac{X^n}{n^2}\\) hội tụ \\(\\Leftrightarrow |X| \\le 1\\) (vì \\(\\sum\\frac{1}{n^2}\\) hội tụ tại cả hai biên \\(|X|=1\\)).<br>Giải \\(|\\ln x| \\ge 1 \\Leftrightarrow x \\ge e\\) hoặc \\(0 < x \\le \\frac{1}{e}\\)."
  },
  {
    "id": "C4_TL33",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.8",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{1}{2^n}\\left(\\frac{2x+1}{x+2}\\right)^n\\).",
    "options": [
      "\\(\\left(-\\infty; -\\frac{5}{4}\\right)\\).",
      "\\(\\left[-\\frac{5}{4}; +\\infty\\right)\\).",
      "\\(\\left(-\\frac{5}{4}; +\\infty\\right)\\).",
      "\\(\\left(-2; -\\frac{5}{4}\\right)\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(\\lim_{n\\to\\infty}\\sqrt[n]{|u_n|} = \\left|\\frac{2x+1}{2x+4}\\right| < 1 \\Leftrightarrow (2x+1)^2 < (2x+4)^2 \\Leftrightarrow 12x + 15 > 0 \\Leftrightarrow x > -\\frac{5}{4}\\).<br>Tại \\(x = -\\frac{5}{4}\\), \\(|u_n| = 1 \\ne 0\\) nên phân kỳ. Vậy miền hội tụ là \\(\\left(-\\frac{5}{4}; +\\infty\\right)\\)."
  },
  {
    "id": "C4_TL34",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.9",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{2n+1}\\left(\\frac{1-x}{1+x}\\right)^n\\).",
    "options": [
      "\\((-1; +\\infty)\\).",
      "\\((0; +\\infty)\\).",
      "\\([-1; 0]\\).",
      "\\([0; +\\infty)\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(X = -\\frac{1-x}{1+x} = \\frac{x-1}{x+1}\\). Chuỗi \\(\\sum\\frac{X^n}{2n+1}\\) hội tụ \\(\\Leftrightarrow -1 \\le \\frac{x-1}{x+1} < 1\\).<br>• \\(\\frac{x-1}{x+1} < 1 \\Leftrightarrow \\frac{-2}{x+1} < 0 \\Leftrightarrow x > -1\\).<br>• Với \\(x > -1\\): \\(-1 \\le \\frac{x-1}{x+1} \\Leftrightarrow -(x+1) \\le x-1 \\Leftrightarrow x \\ge 0\\).<br>Vậy miền hội tụ là \\([0; +\\infty)\\)."
  },
  {
    "id": "C4_TL35",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.10",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{n(2x-3)^n}\\).",
    "options": [
      "\\((-\\infty; 1) \\cup [2; +\\infty)\\).",
      "\\((-\\infty; 1] \\cup (2; +\\infty)\\).",
      "\\((1; 2]\\).",
      "\\([1; 2)\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(X = -\\frac{1}{2x-3}\\). Chuỗi \\(\\sum\\frac{X^n}{n}\\) hội tụ \\(\\Leftrightarrow -1 \\le -\\frac{1}{2x-3} < 1 \\Leftrightarrow -1 < \\frac{1}{2x-3} \\le 1\\).<br>• Nếu \\(x > \\frac{3}{2}\\): \\(2x-3 \\ge 1 \\Leftrightarrow x \\ge 2\\).<br>• Nếu \\(x < \\frac{3}{2}\\): \\(2x-3 < -1 \\Leftrightarrow x < 1\\).<br>Vậy miền hội tụ là \\((-\\infty; 1) \\cup [2; +\\infty)\\)."
  },
  {
    "id": "C4_TL36",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.11",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{(x-1)^{2n}}{n\\cdot 4^n}\\).",
    "options": [
      "\\([-1; 3]\\).",
      "\\((-1; 3)\\).",
      "\\([-1; 3)\\).",
      "\\((-1; 3]\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(X = \\frac{(x-1)^2}{4} \\ge 0\\). Chuỗi \\(\\sum\\frac{X^n}{n}\\) hội tụ \\(\\Leftrightarrow X < 1 \\Leftrightarrow (x-1)^2 < 4 \\Leftrightarrow -1 < x < 3\\).<br>Tại cả hai đầu mút \\(x = -1\\) và \\(x = 3\\), chuỗi đều trở thành \\(\\sum\\frac{1}{n}\\) phân kỳ. Vậy miền hội tụ là \\((-1; 3)\\)."
  },
  {
    "id": "C4_TL37",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.12",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{(x+1)^{2n}}{n\\cdot 4^n}\\).",
    "options": [
      "\\([-3; 1]\\).",
      "\\((-3; 1]\\).",
      "\\((-3; 1)\\).",
      "\\([-3; 1)\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng điều kiện \\(\\frac{(x+1)^2}{4} < 1 \\Leftrightarrow -2 < x+1 < 2 \\Leftrightarrow -3 < x < 1\\).<br>Tại \\(x = -3\\) và \\(x = 1\\), chuỗi đều trở thành \\(\\sum\\frac{1}{n}\\) (phân kỳ). Vậy miền hội tụ là \\((-3; 1)\\)."
  },
  {
    "id": "C4_TL38",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.13",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n x^{2n}}{n(2n-1)}\\).",
    "options": [
      "\\((-1; 1)\\).",
      "\\((-1; 1]\\).",
      "\\([-1; 1)\\).",
      "\\([-1; 1]\\)."
    ],
    "correct": 3,
    "explanation": "Bán kính hội tụ đối với \\(x^2\\) là \\(1 \\Rightarrow |x| < 1\\).<br>Tại hai đầu mút \\(x = \\pm 1\\): \\(|u_n| = \\frac{1}{n(2n-1)} \\sim \\frac{1}{2n^2}\\) (\\(\\alpha = 2 > 1\\)), nên chuỗi hội tụ tuyệt đối tại cả hai đầu mút. Vậy miền hội tụ là \\([-1; 1]\\)."
  },
  {
    "id": "C4_TL39",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.14",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(x-1)^{2n}}{n\\cdot 9^n}\\).",
    "options": [
      "\\((-2; 4)\\).",
      "\\([-2; 4]\\).",
      "\\([-2; 4)\\).",
      "\\((-2; 4]\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(X = \\frac{(x-1)^2}{9} \\ge 0\\). Điều kiện hội tụ: \\(X < 1 \\Leftrightarrow |x-1| < 3 \\Leftrightarrow -2 < x < 4\\).<br>Tại hai đầu mút \\(x = -2\\) và \\(x = 4\\), chuỗi đều trở thành \\(\\sum\\frac{1}{n}\\) phân kỳ. Vậy miền hội tụ là \\((-2; 4)\\)."
  },
  {
    "id": "C4_TL40",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.15",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(-2)^n}{n\\pi^n}x^n\\).",
    "options": [
      "\\(\\left[-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right]\\).",
      "\\(\\left(-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right]\\).",
      "\\(\\left[-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right)\\).",
      "\\(\\left(-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right)\\)."
    ],
    "correct": 1,
    "explanation": "Bán kính hội tụ \\(R = \\frac{\\pi}{2}\\), khoảng hội tụ \\(\\left(-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right)\\).<br>• Tại \\(x = \\frac{\\pi}{2}\\): \\(\\sum\\frac{(-1)^n}{n}\\) (hội tụ theo Leibnitz).<br>• Tại \\(x = -\\frac{\\pi}{2}\\): \\(\\sum\\frac{1}{n}\\) (phân kỳ).<br>Vậy miền hội tụ là \\(\\left(-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right]\\)."
  },
  {
    "id": "C4_TL41",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.16",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{\\ln n}{n^2+1}x^n\\).",
    "options": [
      "\\((-1; 1)\\).",
      "\\((-1; 1]\\).",
      "\\([-1; 1]\\).",
      "\\([-1; 1)\\)."
    ],
    "correct": 2,
    "explanation": "Bán kính hội tụ \\(R = \\lim_{n\\to\\infty}\\frac{a_n}{a_{n+1}} = 1 \\Rightarrow\\) khoảng hội tụ \\((-1; 1)\\).<br>Tại \\(x = \\pm 1\\): \\(|u_n| = \\frac{\\ln n}{n^2+1} < \\frac{n^{1/2}}{n^2} = \\frac{1}{n^{3/2}}\\) (hội tụ tuyệt đối). Vậy miền hội tụ là \\([-1; 1]\\)."
  },
  {
    "id": "C4_TL42",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.17",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}(-1)^n\\left(\\frac{1+n}{n^2}\\right)x^n\\).",
    "options": [
      "\\([-1; 1]\\).",
      "\\((-1; 1)\\).",
      "\\([-1; 1)\\).",
      "\\((-1; 1]\\)."
    ],
    "correct": 3,
    "explanation": "Bán kính hội tụ \\(R = 1\\), khoảng hội tụ \\((-1; 1)\\).<br>• Tại \\(x = 1\\): \\(\\sum(-1)^n\\frac{1+n}{n^2}\\) (đan dấu, hội tụ theo Leibnitz).<br>• Tại \\(x = -1\\): \\(\\sum\\frac{1+n}{n^2}\\) (chuỗi dương \\(\\sim \\sum\\frac{1}{n}\\), phân kỳ).<br>Vậy miền hội tụ là \\((-1; 1]\\)."
  },
  {
    "id": "C4_TL43",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.18",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(x+1)^n}{2^n(2n+1)}\\).",
    "options": [
      "\\([-3; 1)\\).",
      "\\((-3; 1]\\).",
      "\\((-3; 1)\\).",
      "\\([-3; 1]\\)."
    ],
    "correct": 0,
    "explanation": "Tâm \\(x_0 = -1\\), bán kính \\(R = 2 \\Rightarrow\\) khoảng hội tụ \\((-3; 1)\\).<br>• Tại \\(x = -3\\): \\(\\sum\\frac{(-1)^n}{2n+1}\\) (hội tụ theo Leibnitz).<br>• Tại \\(x = 1\\): \\(\\sum\\frac{1}{2n+1}\\) (phân kỳ). Vậy miền hội tụ là \\([-3; 1)\\)."
  },
  {
    "id": "C4_TL44",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.19",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n x^n}{n(2n+1)}\\).",
    "options": [
      "\\((-1; 1)\\).",
      "\\([-1; 1]\\).",
      "\\((-1; 1]\\).",
      "\\([-1; 1)\\)."
    ],
    "correct": 1,
    "explanation": "Bán kính hội tụ \\(R = 1\\), khoảng hội tụ \\((-1; 1)\\).<br>Tại \\(x = \\pm 1\\): \\(|u_n| = \\frac{1}{n(2n+1)} \\sim \\frac{1}{2n^2}\\) (\\(\\alpha = 2 > 1\\)), nên hội tụ tuyệt đối tại cả 2 đầu mút. Vậy miền hội tụ là \\([-1; 1]\\)."
  },
  {
    "id": "C4_TL45",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.20",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(x-1)^n}{2^n(n+2)}\\).",
    "options": [
      "\\((-1; 3]\\).",
      "\\((-1; 3)\\).",
      "\\([-1; 3)\\).",
      "\\([-1; 3]\\)."
    ],
    "correct": 2,
    "explanation": "Tâm \\(x_0 = 1\\), bán kính \\(R = 2 \\Rightarrow\\) khoảng hội tụ \\((-1; 3)\\).<br>• Tại \\(x = -1\\): \\(\\sum\\frac{(-1)^n}{n+2}\\) (hội tụ theo Leibnitz).<br>• Tại \\(x = 3\\): \\(\\sum\\frac{1}{n+2}\\) (phân kỳ). Vậy miền hội tụ là \\([-1; 3)\\)."
  },
  {
    "id": "C4_TL46",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": false,
    "source": "Chương 4 - Tự luận Bài 3.21",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=0}^{+\\infty}\\frac{(-1)^n(x+2)^n}{\\sqrt{n^2+1}}\\).",
    "options": [
      "\\([-3; -1)\\).",
      "\\((-3; -1)\\).",
      "\\([-3; -1]\\).",
      "\\((-3; -1]\\)."
    ],
    "correct": 3,
    "explanation": "Tâm \\(x_0 = -2\\), bán kính \\(R = 1 \\Rightarrow\\) khoảng hội tụ \\((-3; -1)\\).<br>• Tại \\(x = -1\\): \\(\\sum\\frac{(-1)^n}{\\sqrt{n^2+1}}\\) (chuỗi đan dấu thỏa Leibnitz nên hội tụ).<br>• Tại \\(x = -3\\): \\(\\sum\\frac{1}{\\sqrt{n^2+1}}\\) (\\(\\sim\\sum\\frac{1}{n}\\), phân kỳ). Vậy miền hội tụ là \\((-3; -1]\\)."
  },
  {
    "id": "C1_V01",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng ∞ - ∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\left(\\sqrt{4x^2 + 6x - 1} - 2x\\right)\\).",
    "options": [
      "\\(\\frac{3}{2}\\).",
      "\\(3\\).",
      "\\(\\frac{3}{4}\\).",
      "\\(0\\)."
    ],
    "correct": 0,
    "explanation": "Nhân liên hợp rồi chia tử mẫu cho \\(x > 0\\): \\(I = \\lim_{x\\to+\\infty}\\frac{6x - 1}{\\sqrt{4x^2+6x-1}+2x} = \\lim_{x\\to+\\infty}\\frac{6 - \\frac{1}{x}}{\\sqrt{4+\\frac{6}{x}-\\frac{1}{x^2}}+2} = \\frac{6}{4} = \\frac{3}{2}\\)."
  },
  {
    "id": "C1_V02",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng ∞ - ∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to -\\infty}\\left(\\sqrt{9x^2 - 12x + 5} + 3x\\right)\\).",
    "options": [
      "\\(-2\\).",
      "\\(2\\).",
      "\\(4\\).",
      "\\(-4\\)."
    ],
    "correct": 1,
    "explanation": "Nhân liên hợp: \\(I = \\lim_{x\\to-\\infty}\\frac{-12x + 5}{\\sqrt{9x^2-12x+5} - 3x}\\). Vì \\(x \\to -\\infty\\) nên \\(\\sqrt{9x^2-12x+5} = -x\\sqrt{9-\\frac{12}{x}+\\frac{5}{x^2}}\\). Chia tử mẫu cho \\(x\\): \\(I = \\frac{-12}{-3 - 3} = 2\\)."
  },
  {
    "id": "C1_V03",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng ∞ - ∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\left(\\sqrt{x^2 + 5x + 2} - \\sqrt{x^2 - 3x + 1}\\right)\\).",
    "options": [
      "\\(1\\).",
      "\\(2\\).",
      "\\(4\\).",
      "\\(8\\)."
    ],
    "correct": 2,
    "explanation": "Nhân liên hợp rồi chia tử mẫu cho \\(x > 0\\): \\(I = \\lim_{x\\to+\\infty}\\frac{8x + 1}{\\sqrt{x^2+5x+2} + \\sqrt{x^2-3x+1}} = \\frac{8}{1 + 1} = 4\\)."
  },
  {
    "id": "C1_V04",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng ∞ - ∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\left(\\sqrt[3]{8x^3 + 12x^2 + 1} - 2x\\right)\\).",
    "options": [
      "\\(3\\).",
      "\\(2\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(1\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng liên hợp bậc ba \\(a - b = \\frac{a^3 - b^3}{a^2 + ab + b^2}\\) rồi chia tử mẫu cho \\(x^2\\): \\(I = \\lim_{x\\to+\\infty}\\frac{12x^2 + 1}{\\sqrt[3]{(8x^3+12x^2+1)^2} + 2x\\sqrt[3]{8x^3+12x^2+1} + 4x^2} = \\frac{12}{4 + 4 + 4} = 1\\)."
  },
  {
    "id": "C1_V05",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Giới hạn vô cùng",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\frac{3\\cdot 5^x - 2\\cdot 3^x}{4\\cdot 5^x + 7}\\).",
    "options": [
      "\\(\\frac{3}{4}\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(0\\).",
      "\\(\\frac{3}{11}\\)."
    ],
    "correct": 0,
    "explanation": "Chia cả tử và mẫu cho số hạng trội nhất \\(5^x\\): \\(I = \\lim_{x\\to+\\infty}\\frac{3 - 2\\left(\\frac{3}{5}\\right)^x}{4 + \\frac{7}{5^x}} = \\frac{3}{4}\\)."
  },
  {
    "id": "C1_V06",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Giới hạn vô cùng",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to -\\infty}\\frac{2e^x + 5e^{-x}}{3e^x - 2e^{-x}}\\).",
    "options": [
      "\\(\\frac{2}{3}\\).",
      "\\(-\\frac{5}{2}\\).",
      "\\(\\frac{5}{2}\\).",
      "\\(-\\frac{2}{3}\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to -\\infty\\), số hạng trội nhất là \\(e^{-x}\\) (vì \\(e^{2x} \\to 0\\)). Chia cả tử và mẫu cho \\(e^{-x}\\): \\(I = \\lim_{x\\to-\\infty}\\frac{2e^{2x} + 5}{3e^{2x} - 2} = -\\frac{5}{2}\\)."
  },
  {
    "id": "C1_V07",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Giới hạn vô cùng",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\frac{\\sqrt{9x^2 + 2x} + x}{2x - 1}\\).",
    "options": [
      "\\(\\frac{3}{2}\\).",
      "\\(1\\).",
      "\\(2\\).",
      "\\(4\\)."
    ],
    "correct": 2,
    "explanation": "Với \\(x > 0\\), chia cả tử và mẫu cho \\(x\\): \\(I = \\lim_{x\\to+\\infty}\\frac{\\sqrt{9 + \\frac{2}{x}} + 1}{2 - \\frac{1}{x}} = \\frac{3 + 1}{2} = 2\\)."
  },
  {
    "id": "C1_V08",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Giới hạn vô cùng",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to -\\infty}\\frac{\\sqrt{4x^2 + 3x} - x}{3x + 2}\\).",
    "options": [
      "\\(\\frac{1}{3}\\).",
      "\\(\\frac{2}{3}\\).",
      "\\(-\\frac{1}{3}\\).",
      "\\(-1\\)."
    ],
    "correct": 3,
    "explanation": "Với \\(x < 0\\), ta có \\(\\sqrt{4x^2 + 3x} = -x\\sqrt{4 + \\frac{3}{x}}\\). Chia cả tử và mẫu cho \\(x\\): \\(I = \\lim_{x\\to-\\infty}\\frac{-\\sqrt{4+\\frac{3}{x}} - 1}{3 + \\frac{2}{x}} = \\frac{-2 - 1}{3} = -1\\)."
  },
  {
    "id": "C1_V09",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Giới hạn một phía",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 1^+}\\frac{4}{1 + e^{\\frac{1}{x-1}}}\\).",
    "options": [
      "\\(0\\).",
      "\\(4\\).",
      "\\(2\\).",
      "\\(+\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 1^+\\) thì \\(x - 1 \\to 0^+ \\Rightarrow \\frac{1}{x-1} \\to +\\infty \\Rightarrow e^{\\frac{1}{x-1}} \\to +\\infty\\). Suy ra \\(I = \\frac{4}{1 + (+\\infty)} = 0\\)."
  },
  {
    "id": "C1_V10",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Giới hạn một phía",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 1^-}\\frac{6}{2 + e^{\\frac{1}{x-1}}}\\).",
    "options": [
      "\\(0\\).",
      "\\(3\\).",
      "\\(2\\).",
      "\\(6\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to 1^-\\) thì \\(x - 1 \\to 0^- \\Rightarrow \\frac{1}{x-1} \\to -\\infty \\Rightarrow e^{\\frac{1}{x-1}} \\to 0\\). Suy ra \\(I = \\frac{6}{2 + 0} = 3\\)."
  },
  {
    "id": "C1_V11",
    "chapter": 1,
    "methodId": "c1_inf_alg",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Giới hạn một phía",
    "question": "Tính hai giới hạn \\(L_1 = \\lim_{x\\to 2^+}\\arctan\\frac{1}{x-2}\\) và \\(L_2 = \\lim_{x\\to 2^-}\\arctan\\frac{1}{x-2}\\).",
    "options": [
      "\\(L_1 = -\\frac{\\pi}{2};\\; L_2 = \\frac{\\pi}{2}\\).",
      "\\(L_1 = 0;\\; L_2 = \\frac{\\pi}{2}\\).",
      "\\(L_1 = \\frac{\\pi}{2};\\; L_2 = -\\frac{\\pi}{2}\\).",
      "\\(L_1 = \\frac{\\pi}{2};\\; L_2 = \\frac{\\pi}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x \\to 2^+\\): \\(\\frac{1}{x-2} \\to +\\infty \\Rightarrow L_1 = \\frac{\\pi}{2}\\). Khi \\(x \\to 2^-\\): \\(\\frac{1}{x-2} \\to -\\infty \\Rightarrow L_2 = -\\frac{\\pi}{2}\\)."
  },
  {
    "id": "C1_V12",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - VCB tương đương",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\ln(1 + 3x^2)}{1 - \\cos 2x}\\).",
    "options": [
      "\\(\\frac{3}{4}\\).",
      "\\(3\\).",
      "\\(\\frac{2}{3}\\).",
      "\\(\\frac{3}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x \\to 0\\), thay VCB chuẩn: \\(\\ln(1+3x^2) \\sim 3x^2\\) và \\(1 - \\cos 2x \\sim \\frac{(2x)^2}{2} = 2x^2\\). Vậy \\(I = \\lim_{x\\to 0}\\frac{3x^2}{2x^2} = \\frac{3}{2}\\)."
  },
  {
    "id": "C1_V13",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - VCB tương đương",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{e^{\\sin 3x} - 1}{\\arctan 2x}\\).",
    "options": [
      "\\(\\frac{3}{2}\\).",
      "\\(\\frac{2}{3}\\).",
      "\\(3\\).",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0\\), dùng VCB chuẩn: \\(e^{\\sin 3x} - 1 \\sim \\sin 3x \\sim 3x\\) và \\(\\arctan 2x \\sim 2x\\). Suy ra \\(I = \\lim_{x\\to 0}\\frac{3x}{2x} = \\frac{3}{2}\\)."
  },
  {
    "id": "C1_V14",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - VCB tương đương",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\sqrt[3]{1 + 6x} - 1}{\\ln(1 + 4x)}\\).",
    "options": [
      "\\(\\frac{3}{2}\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(\\frac{2}{3}\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x \\to 0\\), áp dụng \\((1+u)^\\alpha - 1 \\sim \\alpha u\\) và \\(\\ln(1+u) \\sim u\\): \\(\\sqrt[3]{1+6x} - 1 \\sim \\frac{1}{3}(6x) = 2x\\) và \\(\\ln(1+4x) \\sim 4x\\). Suy ra \\(I = \\frac{2x}{4x} = \\frac{1}{2}\\)."
  },
  {
    "id": "C1_V15",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - VCB tương đương",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\arcsin 5x - \\tan 2x}{3x + \\sin^2 x}\\).",
    "options": [
      "\\(\\frac{5}{3}\\).",
      "\\(\\frac{7}{3}\\).",
      "\\(1\\).",
      "\\(\\frac{2}{3}\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x \\to 0\\), giữ bậc thấp nhất bằng VCB chuẩn: tử số là \\(5x - 2x + o(x) \\sim 3x\\), mẫu số là \\(3x + x^2 + o(x^2) \\sim 3x\\). Vậy \\(I = \\lim_{x\\to 0}\\frac{3x}{3x} = 1\\)."
  },
  {
    "id": "C1_V16",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - VCB tương đương",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{3^{2x} - 2^{3x}}{x}\\).",
    "options": [
      "\\(\\ln\\frac{3}{2}\\).",
      "\\(\\ln\\frac{8}{9}\\).",
      "\\(6\\ln\\frac{3}{2}\\).",
      "\\(\\ln\\frac{9}{8}\\)."
    ],
    "correct": 3,
    "explanation": "Tách \\(3^{2x} - 2^{3x} = (9^x - 1) - (8^x - 1)\\). Dùng VCB chuẩn \\(a^x - 1 \\sim x\\ln a\\): \\(I = \\lim_{x\\to 0}\\left(\\frac{9^x - 1}{x} - \\frac{8^x - 1}{x}\\right) = \\ln 9 - \\ln 8 = \\ln\\frac{9}{8}\\)."
  },
  {
    "id": "C1_V17",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - VCB tương đương",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\sqrt{1 + 4x^2} - \\cos 2x}{x^2}\\).",
    "options": [
      "\\(4\\).",
      "\\(2\\).",
      "\\(3\\).",
      "\\(0\\)."
    ],
    "correct": 0,
    "explanation": "Thêm bớt \\(1\\) rồi thay VCB chuẩn khi \\(x \\to 0\\): \\(\\sqrt{1+4x^2} - 1 \\sim \\frac{1}{2}(4x^2) = 2x^2\\) và \\(1 - \\cos 2x \\sim \\frac{(2x)^2}{2} = 2x^2\\). Do đó \\(I = \\lim_{x\\to 0}\\frac{2x^2 + 2x^2}{x^2} = 4\\)."
  },
  {
    "id": "C1_V18",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - VCB tương đương",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 1}\\frac{\\ln x}{\\sin(\\pi(x - 1))}\\).",
    "options": [
      "\\(\\pi\\).",
      "\\(\\frac{1}{\\pi}\\).",
      "\\(-\\frac{1}{\\pi}\\).",
      "\\(1\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(u = x - 1 \\to 0\\). Thay VCB chuẩn: \\(\\ln(1+u) \\sim u\\) và \\(\\sin(\\pi u) \\sim \\pi u\\). Suy ra \\(I = \\lim_{u\\to 0}\\frac{u}{\\pi u} = \\frac{1}{\\pi}\\)."
  },
  {
    "id": "C1_V19",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - VCB tương đương",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty} x^2\\left(1 - \\cos\\frac{3}{x}\\right)\\).",
    "options": [
      "\\(\\frac{3}{2}\\).",
      "\\(9\\).",
      "\\(\\frac{9}{2}\\).",
      "\\(\\frac{9}{4}\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(u = \\frac{1}{x} \\to 0\\). Dùng VCB chuẩn \\(1 - \\cos(3u) \\sim \\frac{(3u)^2}{2} = \\frac{9}{2}u^2\\): \\(I = \\lim_{u\\to 0}\\frac{\\frac{9}{2}u^2}{u^2} = \\frac{9}{2}\\)."
  },
  {
    "id": "C1_V20",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Phần chính VCB",
    "question": "Tìm phần chính dạng \\(Cx^\\alpha\\) của vô cùng bé \\(f(x) = 1 - \\cos 3x + \\ln(1 + 2x^2)\\) khi \\(x \\to 0\\).",
    "options": [
      "\\(\\frac{11}{2}x^2\\).",
      "\\(\\frac{7}{2}x^2\\).",
      "\\(5x^2\\).",
      "\\(\\frac{13}{2}x^2\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x \\to 0\\): \\(1 - \\cos 3x \\sim \\frac{9}{2}x^2\\) và \\(\\ln(1+2x^2) \\sim 2x^2\\). Cộng hai phần chính cùng bậc \\(2\\) (không triệt tiêu): \\(f(x) \\sim \\left(\\frac{9}{2} + 2\\right)x^2 = \\frac{13}{2}x^2\\)."
  },
  {
    "id": "C1_V21",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Phần chính VCB",
    "question": "Tìm phần chính dạng \\(Cx^\\alpha\\) của vô cùng bé \\(f(x) = \\sqrt{1 + 4x} - 1 - 2x\\) khi \\(x \\to 0\\).",
    "options": [
      "\\(-2x^2\\).",
      "\\(2x^2\\).",
      "\\(-4x^2\\).",
      "\\(-\\frac{1}{2}x^2\\)."
    ],
    "correct": 0,
    "explanation": "Vì số hạng bậc nhất bị triệt tiêu, giữ đến bậc hai theo khai triển \\((1+u)^{1/2} = 1 + \\frac{1}{2}u - \\frac{1}{8}u^2 + o(u^2)\\) với \\(u = 4x\\): \\(f(x) = \\left(1 + 2x - \\frac{1}{8}(16x^2) + o(x^2)\\right) - 1 - 2x = -2x^2 + o(x^2)\\)."
  },
  {
    "id": "C1_V22",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Phần chính VCB",
    "question": "Tìm phần chính dạng \\(Cx^\\alpha\\) của vô cùng bé \\(f(x) = e^{2x^2} - \\cos 2x\\) khi \\(x \\to 0\\).",
    "options": [
      "\\(2x^2\\).",
      "\\(4x^2\\).",
      "\\(3x^2\\).",
      "\\(6x^2\\)."
    ],
    "correct": 1,
    "explanation": "Thêm bớt \\(1\\): \\(f(x) = (e^{2x^2} - 1) + (1 - \\cos 2x)\\). Thay VCB chuẩn: \\(e^{2x^2} - 1 \\sim 2x^2\\) và \\(1 - \\cos 2x \\sim \\frac{(2x)^2}{2} = 2x^2\\). Suy ra \\(f(x) \\sim 4x^2\\)."
  },
  {
    "id": "C1_V23",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Phần chính VCB",
    "question": "Tìm phần chính dạng \\(Cx^\\alpha\\) của vô cùng bé \\(f(x) = \\tan 2x - \\sin 2x\\) khi \\(x \\to 0\\).",
    "options": [
      "\\(2x^3\\).",
      "\\(\\frac{1}{2}x^3\\).",
      "\\(4x^3\\).",
      "\\(8x^3\\)."
    ],
    "correct": 2,
    "explanation": "Viết lại \\(f(x) = \\tan 2x (1 - \\cos 2x)\\). Thay VCB chuẩn khi \\(x \\to 0\\): \\(\\tan 2x \\sim 2x\\) và \\(1 - \\cos 2x \\sim \\frac{(2x)^2}{2} = 2x^2\\). Suy ra \\(f(x) \\sim 2x \\cdot 2x^2 = 4x^3\\)."
  },
  {
    "id": "C1_V24",
    "chapter": 1,
    "methodId": "c1_vcb",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - So sánh VCB",
    "question": "So sánh hai vô cùng bé \\(f(x) = \\ln(1 + \\tan 3x)\\) và \\(g(x) = \\arcsin 3x\\) khi \\(x \\to 0\\).",
    "options": [
      "\\(f(x)\\) là VCB bậc cao hơn \\(g(x)\\).",
      "\\(f(x)\\) là VCB bậc thấp hơn \\(g(x)\\).",
      "\\(f(x)\\) và \\(g(x)\\) cùng bậc nhưng không tương đương.",
      "\\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương."
    ],
    "correct": 3,
    "explanation": "Khi \\(x \\to 0\\), thay VCB chuẩn: \\(f(x) = \\ln(1+\\tan 3x) \\sim \\tan 3x \\sim 3x\\) và \\(g(x) = \\arcsin 3x \\sim 3x\\). Vì \\(\\lim_{x\\to 0}\\frac{f(x)}{g(x)} = 1\\) nên \\(f(x)\\) và \\(g(x)\\) là hai VCB tương đương."
  },
  {
    "id": "C1_V25",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\left(\\frac{x + 3}{x - 2}\\right)^{2x - 1}\\).",
    "options": [
      "\\(e^{10}\\).",
      "\\(e^{5}\\).",
      "\\(e^{2}\\).",
      "\\(e^{-10}\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(1^\\infty\\). Dùng công thức \\(I = e^L\\) với \\(L = \\lim_{x\\to+\\infty}\\left(\\frac{x+3}{x-2} - 1\\right)(2x - 1) = \\lim_{x\\to+\\infty}\\frac{5(2x-1)}{x-2} = 10\\). Vậy \\(I = e^{10}\\)."
  },
  {
    "id": "C1_V26",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\left(\\frac{3x - 1}{3x + 5}\\right)^{x + 2}\\).",
    "options": [
      "\\(e^{-6}\\).",
      "\\(e^{-2}\\).",
      "\\(e^{2}\\).",
      "\\(e^{-1/2}\\)."
    ],
    "correct": 1,
    "explanation": "Dạng \\(1^\\infty\\). Áp dụng \\(I = e^L\\) với \\(L = \\lim_{x\\to+\\infty}\\left(\\frac{3x-1}{3x+5} - 1\\right)(x+2) = \\lim_{x\\to+\\infty}\\frac{-6(x+2)}{3x+5} = -2\\). Vậy \\(I = e^{-2}\\)."
  },
  {
    "id": "C1_V27",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\left(1 + \\tan 3x\\right)^{\\cot 2x}\\).",
    "options": [
      "\\(e^{6}\\).",
      "\\(e^{\\frac{2}{3}}\\).",
      "\\(e^{\\frac{3}{2}}\\).",
      "\\(e^{3}\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(1^\\infty\\). Dùng \\(I = e^L\\) với \\(L = \\lim_{x\\to 0}\\tan 3x \\cdot \\cot 2x = \\lim_{x\\to 0}\\frac{\\tan 3x}{\\tan 2x} = \\lim_{x\\to 0}\\frac{3x}{2x} = \\frac{3}{2}\\). Vậy \\(I = e^{\\frac{3}{2}}\\)."
  },
  {
    "id": "C1_V28",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\left(\\cos 2x\\right)^{\\frac{3}{x^2}}\\).",
    "options": [
      "\\(e^{-3}\\).",
      "\\(e^{-12}\\).",
      "\\(e^{6}\\).",
      "\\(e^{-6}\\)."
    ],
    "correct": 3,
    "explanation": "Dạng \\(1^\\infty\\). Dùng \\(I = e^L\\) với \\(L = \\lim_{x\\to 0}(\\cos 2x - 1)\\cdot\\frac{3}{x^2} = \\lim_{x\\to 0}\\left(-\\frac{(2x)^2}{2}\\right)\\cdot\\frac{3}{x^2} = -6\\). Vậy \\(I = e^{-6}\\)."
  },
  {
    "id": "C1_V29",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\left(\\cos x + \\sin 2x\\right)^{\\frac{3}{x}}\\).",
    "options": [
      "\\(e^{6}\\).",
      "\\(e^{3}\\).",
      "\\(e^{2}\\).",
      "\\(e^{-6}\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(1^\\infty\\). Áp dụng \\(I = e^L\\) với \\(L = \\lim_{x\\to 0}(\\cos x - 1 + \\sin 2x)\\cdot\\frac{3}{x} = \\lim_{x\\to 0}\\left(-\\frac{x^2}{2} + 2x\\right)\\cdot\\frac{3}{x} = 6\\). Vậy \\(I = e^6\\)."
  },
  {
    "id": "C1_V30",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to +\\infty}\\left(\\frac{2x^2 + 3x + 1}{2x^2 - x + 4}\\right)^{x}\\).",
    "options": [
      "\\(e^{4}\\).",
      "\\(e^{2}\\).",
      "\\(e^{-2}\\).",
      "\\(e\\)."
    ],
    "correct": 1,
    "explanation": "Dạng \\(1^\\infty\\). Áp dụng \\(I = e^L\\) với \\(L = \\lim_{x\\to+\\infty}\\left(\\frac{2x^2+3x+1}{2x^2-x+4} - 1\\right)\\cdot x = \\lim_{x\\to+\\infty}\\frac{(4x - 3)x}{2x^2 - x + 4} = 2\\). Vậy \\(I = e^2\\)."
  },
  {
    "id": "C1_V31",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\left(2 - \\cos 2x\\right)^{\\frac{1}{x^2}}\\).",
    "options": [
      "\\(e\\).",
      "\\(e^{4}\\).",
      "\\(e^{2}\\).",
      "\\(e^{-2}\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(1^\\infty\\). Áp dụng \\(I = e^L\\) với \\(L = \\lim_{x\\to 0}(1 - \\cos 2x)\\cdot\\frac{1}{x^2} = \\lim_{x\\to 0}\\frac{2x^2}{x^2} = 2\\). Vậy \\(I = e^2\\)."
  },
  {
    "id": "C1_V32",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\left(1 + 3x^2\\right)^{\\frac{2}{\\sin^2 x}}\\).",
    "options": [
      "\\(e^{3}\\).",
      "\\(e^{\\frac{3}{2}}\\).",
      "\\(e^{5}\\).",
      "\\(e^{6}\\)."
    ],
    "correct": 3,
    "explanation": "Dạng \\(1^\\infty\\). Áp dụng \\(I = e^L\\) với \\(L = \\lim_{x\\to 0}3x^2 \\cdot \\frac{2}{\\sin^2 x} = \\lim_{x\\to 0}\\frac{6x^2}{x^2} = 6\\). Vậy \\(I = e^6\\)."
  },
  {
    "id": "C1_V33",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\left(1 + \\sin 4x\\right)^{\\frac{1}{\\ln(1 + 2x)}}\\).",
    "options": [
      "\\(e^{2}\\).",
      "\\(e^{4}\\).",
      "\\(e^{\\frac{1}{2}}\\).",
      "\\(e^{8}\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(1^\\infty\\). Áp dụng \\(I = e^L\\) với \\(L = \\lim_{x\\to 0}\\frac{\\sin 4x}{\\ln(1+2x)} = \\lim_{x\\to 0}\\frac{4x}{2x} = 2\\). Vậy \\(I = e^2\\)."
  },
  {
    "id": "C1_V34",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\left(\\frac{1 + 2x}{1 - 3x}\\right)^{\\frac{1}{x}}\\).",
    "options": [
      "\\(e^{-1}\\).",
      "\\(e^{5}\\).",
      "\\(e^{-6}\\).",
      "\\(e^{6}\\)."
    ],
    "correct": 1,
    "explanation": "Dạng \\(1^\\infty\\). Áp dụng \\(I = e^L\\) với \\(L = \\lim_{x\\to 0}\\left(\\frac{1+2x}{1-3x} - 1\\right)\\cdot\\frac{1}{x} = \\lim_{x\\to 0}\\frac{5x}{x(1-3x)} = 5\\). Vậy \\(I = e^5\\)."
  },
  {
    "id": "C1_V35",
    "chapter": 1,
    "methodId": "c1_1inf",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Dạng 1^∞",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 1}\\left(2 - x\\right)^{\\tan\\frac{\\pi x}{2}}\\).",
    "options": [
      "\\(e^{\\frac{\\pi}{2}}\\).",
      "\\(e^{-\\frac{2}{\\pi}}\\).",
      "\\(e^{\\frac{2}{\\pi}}\\).",
      "\\(e^{\\frac{1}{\\pi}}\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(u = x - 1 \\to 0\\). Ta có \\(2 - x = 1 - u\\) và \\(\\tan\\frac{\\pi(1+u)}{2} = -\\cot\\frac{\\pi u}{2}\\). Áp dụng \\(I = e^L\\) với \\(L = \\lim_{u\\to 0}(-u)\\cdot\\left(-\\cot\\frac{\\pi u}{2}\\right) = \\lim_{u\\to 0}\\frac{u}{\\tan\\frac{\\pi u}{2}} = \\frac{2}{\\pi}\\). Vậy \\(I = e^{\\frac{2}{\\pi}}\\)."
  },
  {
    "id": "C1_V36",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{e^{4x} - 1}{\\sin 2x}, & x \\ne 0 \\\\ 2m - 1, & x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 2\\).",
      "\\(m = \\frac{1}{2}\\).",
      "\\(m = 1\\).",
      "\\(m = \\frac{3}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Tính \\(\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0}\\frac{4x}{2x} = 2\\). Điều kiện liên tục: \\(f(0) = 2 \\Leftrightarrow 2m - 1 = 2 \\Leftrightarrow m = \\frac{3}{2}\\)."
  },
  {
    "id": "C1_V37",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{1 - \\cos 4x}{x\\tan 2x}, & x \\ne 0 \\\\ m + 1, & x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 3\\).",
      "\\(m = 4\\).",
      "\\(m = 1\\).",
      "Không tồn tại \\(m\\)."
    ],
    "correct": 0,
    "explanation": "Thay VCB khi \\(x \\to 0\\): \\(\\lim_{x\\to 0}f(x) = \\lim_{x\\to 0}\\frac{\\frac{16x^2}{2}}{x\\cdot 2x} = 4\\). Để hàm liên tục tại \\(0\\): \\(m + 1 = 4 \\Leftrightarrow m = 3\\)."
  },
  {
    "id": "C1_V38",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{1}{1 + e^{\\frac{1}{x-1}}}, & x \\ne 1 \\\\ m, & x = 1 \\end{cases}\\) liên tục tại \\(x = 1\\).",
    "options": [
      "\\(m = 0\\).",
      "Không tồn tại \\(m\\).",
      "\\(m = 1\\).",
      "\\(m = \\frac{1}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Tính giới hạn hai phía: \\(\\lim_{x\\to 1^+} f(x) = 0\\) và \\(\\lim_{x\\to 1^-} f(x) = 1\\). Vì hai giới hạn một phía khác nhau nên không tồn tại \\(m\\) để hàm liên tục tại \\(x = 1\\)."
  },
  {
    "id": "C1_V39",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\sqrt{4+x} - 2}{x}, & x > 0 \\\\ 2x + a, & x \\le 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(a = \\frac{1}{2}\\).",
      "\\(a = 4\\).",
      "\\(a = \\frac{1}{4}\\).",
      "Không tồn tại \\(a\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(f(0) = \\lim_{x\\to 0^-}f(x) = a\\) và \\(\\lim_{x\\to 0^+}f(x) = \\lim_{x\\to 0^+}\\frac{x}{x(\\sqrt{4+x}+2)} = \\frac{1}{4}\\). Điều kiện liên tục suy ra \\(a = \\frac{1}{4}\\)."
  },
  {
    "id": "C1_V40",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} (1 + 2x)^{\\frac{3}{x}}, & x \\ne 0 \\\\ m, & x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = e^3\\).",
      "\\(m = e^2\\).",
      "\\(m = 6\\).",
      "\\(m = e^6\\)."
    ],
    "correct": 3,
    "explanation": "Tính giới hạn dạng \\(1^\\infty\\): \\(\\lim_{x\\to 0}(1+2x)^{3/x} = e^{\\lim_{x\\to 0}(2x)\\cdot\\frac{3}{x}} = e^6\\). Điều kiện liên tục: \\(m = f(0) = e^6\\)."
  },
  {
    "id": "C1_V41",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\ln(1+5x) - 2x}{\\arcsin 3x}, & x \\ne 0 \\\\ a, & x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(a = 1\\).",
      "\\(a = \\frac{5}{3}\\).",
      "\\(a = \\frac{7}{3}\\).",
      "\\(a = \\frac{2}{3}\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x \\to 0\\): tử số \\(\\ln(1+5x) - 2x \\sim 5x - 2x = 3x\\), mẫu số \\(\\arcsin 3x \\sim 3x\\). Suy ra \\(\\lim_{x\\to 0}f(x) = 1 \\Rightarrow a = 1\\)."
  },
  {
    "id": "C1_V42",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\sqrt[3]{1+9x} - 1}{x}, & x \\ne 0 \\\\ 3m - 6, & x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 1\\).",
      "\\(m = 3\\).",
      "\\(m = 2\\).",
      "\\(m = 5\\)."
    ],
    "correct": 1,
    "explanation": "Thay VCB chuẩn \\(\\sqrt[3]{1+9x} - 1 \\sim \\frac{1}{3}(9x) = 3x \\Rightarrow \\lim_{x\\to 0}f(x) = 3\\). Điều kiện liên tục: \\(3m - 6 = 3 \\Leftrightarrow m = 3\\)."
  },
  {
    "id": "C1_V43",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2}, & x > 2 \\\\ mx - 2, & x \\le 2 \\end{cases}\\) liên tục tại \\(x = 2\\).",
    "options": [
      "\\(m = 2\\).",
      "\\(m = 1\\).",
      "\\(m = 3\\).",
      "\\(m = 4\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(\\lim_{x\\to 2^+}f(x) = \\lim_{x\\to 2^+}(x+2) = 4\\) và \\(\\lim_{x\\to 2^-}f(x) = f(2) = 2m - 2\\). Liên tục tại \\(x = 2 \\Leftrightarrow 2m - 2 = 4 \\Leftrightarrow m = 3\\)."
  },
  {
    "id": "C1_V44",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(m\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\sin x}{x^2}, & x \\ne 0 \\\\ m, & x = 0 \\end{cases}\\) liên tục tại \\(x = 0\\).",
    "options": [
      "\\(m = 0\\).",
      "\\(m = 1\\).",
      "\\(m = -1\\).",
      "Không tồn tại \\(m\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x \\to 0\\), \\(\\frac{\\sin x}{x^2} \\sim \\frac{1}{x}\\) tiến ra \\(+\\infty\\) (khi \\(x\\to 0^+\\)) và \\(-\\infty\\) (khi \\(x\\to 0^-\\)). Giới hạn hữu hạn không tồn tại nên không tồn tại \\(m\\)."
  },
  {
    "id": "C1_V45",
    "chapter": 1,
    "methodId": "c1_cont",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.1 - Hàm liên tục",
    "question": "Tìm \\(a\\) để hàm số \\(f(x) = \\begin{cases} \\frac{\\arctan(x-1)}{x^2 - 1}, & x \\ne 1 \\\\ a, & x = 1 \\end{cases}\\) liên tục tại \\(x = 1\\).",
    "options": [
      "\\(a = \\frac{1}{2}\\).",
      "\\(a = 1\\).",
      "\\(a = 2\\).",
      "\\(a = \\frac{1}{4}\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(u = x - 1 \\to 0\\): \\(\\lim_{x\\to 1}\\frac{\\arctan(x-1)}{(x-1)(x+1)} = \\lim_{u\\to 0}\\frac{u}{u(u+2)} = \\frac{1}{2}\\). Vậy \\(a = \\frac{1}{2}\\)."
  },
  {
    "id": "C2_V01",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Vi phân cấp 1",
    "question": "Tính vi phân cấp một \\(dy\\) của hàm số \\(y = \\ln(x^2 + 4)\\).",
    "options": [
      "\\(dy = \\frac{2x}{x^2+4}dx\\).",
      "\\(dy = \\frac{x}{x^2+4}dx\\).",
      "\\(dy = \\frac{1}{x^2+4}dx\\).",
      "\\(dy = \\frac{2}{x^2+4}dx\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng \\(dy = y'(x)dx\\) và đạo hàm hàm hợp \\((\\ln u)' = \\frac{u'}{u}\\): \\(dy = \\frac{2x}{x^2+4}dx\\)."
  },
  {
    "id": "C2_V02",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Vi phân cấp 1",
    "question": "Tính vi phân cấp một \\(dy\\) của hàm số \\(y = \\arctan(3x)\\).",
    "options": [
      "\\(dy = \\frac{3}{1+3x^2}dx\\).",
      "\\(dy = \\frac{3}{1+9x^2}dx\\).",
      "\\(dy = \\frac{1}{1+9x^2}dx\\).",
      "\\(dy = \\frac{9}{1+9x^2}dx\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng \\((\\arctan u)' = \\frac{u'}{1+u^2}\\) với \\(u = 3x\\): \\(dy = \\frac{3}{1+9x^2}dx\\)."
  },
  {
    "id": "C2_V03",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Vi phân cấp 2",
    "question": "Tính vi phân cấp hai \\(d^2y\\) của hàm số \\(y = e^{2x} + \\sin 2x\\) tại \\(x = 0\\).",
    "options": [
      "\\(d^2y(0) = 2dx^2\\).",
      "\\(d^2y(0) = 8dx^2\\).",
      "\\(d^2y(0) = 4dx^2\\).",
      "\\(d^2y(0) = 0\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(y' = 2e^{2x} + 2\\cos 2x \\Rightarrow y'' = 4e^{2x} - 4\\sin 2x\\). Tại \\(x = 0\\): \\(y''(0) = 4 \\Rightarrow d^2y(0) = 4dx^2\\)."
  },
  {
    "id": "C2_V04",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Vi phân cấp 2",
    "question": "Tính vi phân cấp hai \\(d^2y\\) của hàm số \\(y = x e^{-x}\\) tại \\(x = 1\\).",
    "options": [
      "\\(d^2y(1) = e^{-1}dx^2\\).",
      "\\(d^2y(1) = 0\\).",
      "\\(d^2y(1) = -2e^{-1}dx^2\\).",
      "\\(d^2y(1) = -e^{-1}dx^2\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(y' = (1-x)e^{-x} \\Rightarrow y'' = (x-2)e^{-x}\\). Tại \\(x = 1\\): \\(y''(1) = -e^{-1} \\Rightarrow d^2y(1) = -e^{-1}dx^2\\)."
  },
  {
    "id": "C2_V05",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Khả vi tại điểm ghép",
    "question": "Xét tính khả vi tại \\(x = 1\\) của hàm số \\(f(x) = \\begin{cases} x^2 + 2x, & x \\le 1 \\\\ 4x - 1, & x > 1 \\end{cases}\\).",
    "options": [
      "Hàm số khả vi tại \\(x = 1\\) với \\(f'(1) = 4\\).",
      "Hàm số liên tục nhưng không khả vi tại \\(x = 1\\).",
      "Hàm số khả vi tại \\(x = 1\\) với \\(f'(1) = 3\\).",
      "Hàm số không liên tục tại \\(x = 1\\)."
    ],
    "correct": 0,
    "explanation": "Kiểm tra liên tục: \\(\\lim_{x\\to 1^-}f(x) = \\lim_{x\\to 1^+}f(x) = f(1) = 3\\). Tính đạo hàm một phía theo định nghĩa: \\(f'_-(1) = \\lim_{x\\to 1^-}\\frac{x^2+2x-3}{x-1} = 4\\) và \\(f'_+(1) = \\lim_{x\\to 1^+}\\frac{4x-4}{x-1} = 4\\). Vậy hàm khả vi tại \\(x = 1\\) với \\(f'(1) = 4\\)."
  },
  {
    "id": "C2_V06",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Khả vi tại điểm ghép",
    "question": "Xét tính khả vi tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} e^{2x} - 1, & x \\ge 0 \\\\ \\sin x, & x < 0 \\end{cases}\\).",
    "options": [
      "Hàm số khả vi tại \\(x = 0\\) với \\(f'(0) = 2\\).",
      "Hàm số liên tục nhưng không khả vi tại \\(x = 0\\).",
      "Hàm số khả vi tại \\(x = 0\\) với \\(f'(0) = 1\\).",
      "Hàm số không liên tục tại \\(x = 0\\)."
    ],
    "correct": 1,
    "explanation": "Hàm liên tục tại \\(0\\) vì \\(f(0)=0\\) và hai giới hạn bằng \\(0\\). Tính đạo hàm một phía: \\(f'_+(0) = \\lim_{x\\to 0^+}\\frac{e^{2x}-1}{x} = 2\\), còn \\(f'_-(0) = \\lim_{x\\to 0^-}\\frac{\\sin x}{x} = 1\\). Vì \\(f'_+(0) \\ne f'_-(0)\\) nên hàm liên tục nhưng không khả vi tại \\(x = 0\\)."
  },
  {
    "id": "C2_V07",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Khả vi hàm trị tuyệt đối",
    "question": "Cho hàm số \\(y(x) = |(x-2)(x+3)^2|\\). Khẳng định nào sau đây đúng?",
    "options": [
      "Hàm số không khả vi tại cả \\(x = 2\\) và \\(x = -3\\).",
      "Hàm số khả vi tại cả \\(x = 2\\) và \\(x = -3\\).",
      "Hàm số khả vi tại \\(x = -3\\) nhưng không khả vi tại \\(x = 2\\).",
      "Hàm số khả vi tại \\(x = 2\\) nhưng không khả vi tại \\(x = -3\\)."
    ],
    "correct": 2,
    "explanation": "Tại \\(x = -3\\): \\(\\lim_{x\\to -3}\\frac{|(x-2)(x+3)^2|}{x+3} = 0\\) nên hàm khả vi với \\(y'(-3)=0\\). Tại \\(x = 2\\): \\(y'_+(2) = 25\\) còn \\(y'_-(2) = -25\\) nên hàm không khả vi tại \\(x = 2\\)."
  },
  {
    "id": "C2_V08",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm một phía",
    "question": "Tính đạo hàm một phía tại \\(x = 0\\) của hàm số \\(f(x) = \\begin{cases} \\ln(1+3x), & x \\ge 0 \\\\ x^2 - x, & x < 0 \\end{cases}\\).",
    "options": [
      "\\(f'_+(0) = 3;\\; f'_-(0) = 1\\).",
      "\\(f'_+(0) = 1;\\; f'_-(0) = -1\\).",
      "\\(f'_+(0) = 3;\\; f'_-(0) = 0\\).",
      "\\(f'_+(0) = 3;\\; f'_-(0) = -1\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(f(0) = 0\\). Theo định nghĩa: \\(f'_+(0) = \\lim_{x\\to 0^+}\\frac{\\ln(1+3x)}{x} = 3\\) và \\(f'_-(0) = \\lim_{x\\to 0^-}\\frac{x^2-x}{x} = -1\\)."
  },
  {
    "id": "C2_V09",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Tham số để khả vi",
    "question": "Tìm \\(a, b\\) để hàm số \\(f(x) = \\begin{cases} x^2 + 3x, & x \\le 1 \\\\ ax + b, & x > 1 \\end{cases}\\) khả vi tại \\(x = 1\\).",
    "options": [
      "\\(a = 5;\\; b = -1\\).",
      "\\(a = 5;\\; b = 1\\).",
      "\\(a = 4;\\; b = 0\\).",
      "\\(a = 3;\\; b = 1\\)."
    ],
    "correct": 0,
    "explanation": "Điều kiện liên tục tại \\(1\\): \\(a + b = 1 + 3 = 4\\). Điều kiện \\(f'_-(1) = f'_+(1)\\): \\((2x+3)|_{x=1} = a \\Rightarrow a = 5\\). Suy ra \\(b = 4 - 5 = -1\\)."
  },
  {
    "id": "C2_V10",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Tham số để khả vi",
    "question": "Tìm \\(a, b\\) để hàm số \\(f(x) = \\begin{cases} e^{2x}, & x \\le 0 \\\\ ax + b, & x > 0 \\end{cases}\\) khả vi tại \\(x = 0\\).",
    "options": [
      "\\(a = 1;\\; b = 1\\).",
      "\\(a = 2;\\; b = 1\\).",
      "\\(a = 2;\\; b = 0\\).",
      "\\(a = 1;\\; b = 2\\)."
    ],
    "correct": 1,
    "explanation": "Liên tục tại \\(0\\): \\(b = e^0 = 1\\). Đạo hàm hai phía bằng nhau tại \\(0\\): \\(f'_-(0) = 2e^0 = 2 = a\\). Vậy \\(a = 2;\\; b = 1\\)."
  },
  {
    "id": "C2_V11",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm hàm mũ lũy thừa",
    "question": "Tính đạo hàm \\(y'(1)\\) của hàm số \\(y = x^{2x}\\) (với \\(x > 0\\)).",
    "options": [
      "\\(y'(1) = 0\\).",
      "\\(y'(1) = 1\\).",
      "\\(y'(1) = 2\\).",
      "\\(y'(1) = 4\\)."
    ],
    "correct": 2,
    "explanation": "Viết \\(y = e^{2x\\ln x}\\) rồi lấy đạo hàm hàm hợp: \\(y' = x^{2x}(2\\ln x + 2)\\). Thay \\(x = 1\\) được \\(y'(1) = 1\\cdot(0 + 2) = 2\\)."
  },
  {
    "id": "C2_V12",
    "chapter": 2,
    "methodId": "c2_deriv_diff",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm tích tại điểm",
    "question": "Cho \\(y = x(x+1)(x+2)\\cdots(x+10)\\). Tính \\(y'(0)\\).",
    "options": [
      "\\(9!\\).",
      "\\(-10!\\).",
      "\\(11!\\).",
      "\\(10!\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng định nghĩa đạo hàm tại \\(0\\): \\(y'(0) = \\lim_{x\\to 0}\\frac{y(x) - y(0)}{x} = \\lim_{x\\to 0}(x+1)(x+2)\\cdots(x+10) = 10!\\)."
  },
  {
    "id": "C2_V13",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm tham số",
    "question": "Tính đạo hàm \\(y'_x\\) tại \\(t = 1\\) của hàm tham số \\(\\begin{cases} x = t^2 + 2t \\\\ y = t^3 - 3t \\end{cases}\\).",
    "options": [
      "\\(0\\).",
      "\\(\\frac{3}{4}\\).",
      "\\(-\\frac{3}{4}\\).",
      "\\(1\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng công thức \\(y'_x = \\frac{y'_t}{x'_t}\\): \\(x'_t = 2t + 2\\), \\(y'_t = 3t^2 - 3\\). Tại \\(t = 1\\): \\(y'_x(1) = \\frac{3 - 3}{2 + 2} = 0\\)."
  },
  {
    "id": "C2_V14",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm tham số",
    "question": "Tính đạo hàm \\(y'_x\\) tại \\(t = 0\\) của hàm tham số \\(\\begin{cases} x = e^{2t} + t \\\\ y = 3t^2 + 6t \\end{cases}\\).",
    "options": [
      "\\(3\\).",
      "\\(2\\).",
      "\\(6\\).",
      "\\(\\frac{3}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Dùng công thức \\(y'_x = \\frac{y'_t}{x'_t}\\): \\(x'_t = 2e^{2t} + 1\\), \\(y'_t = 6t + 6\\). Tại \\(t = 0\\): \\(y'_x(0) = \\frac{6}{3} = 2\\)."
  },
  {
    "id": "C2_V15",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm tham số",
    "question": "Tính đạo hàm \\(y'_x\\) của hàm tham số \\(\\begin{cases} x = \\ln(1 + t^2) \\\\ y = \\arctan t \\end{cases}\\) (\\(t \\ne 0\\)).",
    "options": [
      "\\(2t\\).",
      "\\(\\frac{1}{t}\\).",
      "\\(\\frac{1}{2t}\\).",
      "\\(-\\frac{1}{2t}\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(x'_t = \\frac{2t}{1+t^2}\\), \\(y'_t = \\frac{1}{1+t^2}\\). Suy ra \\(y'_x = \\frac{y'_t}{x'_t} = \\frac{1}{2t}\\)."
  },
  {
    "id": "C2_V16",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm tham số cấp 2",
    "question": "Tính đạo hàm cấp hai \\(y''_{xx}\\) tại \\(t = 0\\) của hàm tham số \\(\\begin{cases} x = e^t + t \\\\ y = t^2 + 3t \\end{cases}\\).",
    "options": [
      "\\(1\\).",
      "\\(\\frac{1}{2}\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(\\frac{1}{8}\\)."
    ],
    "correct": 3,
    "explanation": "Ta có \\(x'_t = e^t + 1,\\; y'_t = 2t + 3 \\Rightarrow y'_x = \\frac{2t+3}{e^t+1}\\). Suy ra \\((y'_x)'_t = \\frac{2(e^t+1) - (2t+3)e^t}{(e^t+1)^2}\\); tại \\(t = 0\\): \\((y'_x)'_t(0) = \\frac{4 - 3}{4} = \\frac{1}{4}\\). Vậy \\(y''_{xx}(0) = \\frac{(y'_x)'_t(0)}{x'_t(0)} = \\frac{1/4}{2} = \\frac{1}{8}\\)."
  },
  {
    "id": "C2_V17",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm tham số cấp 2",
    "question": "Tính đạo hàm cấp hai \\(y''_{xx}\\) tại \\(t = 1\\) của hàm tham số \\(\\begin{cases} x = t^2 \\\\ y = t^3 \\end{cases}\\).",
    "options": [
      "\\(\\frac{3}{4}\\).",
      "\\(\\frac{3}{2}\\).",
      "\\(3\\).",
      "\\(\\frac{1}{4}\\)."
    ],
    "correct": 0,
    "explanation": "Ta có \\(y'_x = \\frac{3t^2}{2t} = \\frac{3}{2}t \\Rightarrow (y'_x)'_t = \\frac{3}{2}\\). Suy ra \\(y''_{xx} = \\frac{(y'_x)'_t}{x'_t} = \\frac{3}{4t}\\); tại \\(t = 1\\) được \\(\\frac{3}{4}\\)."
  },
  {
    "id": "C2_V18",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm tham số",
    "question": "Tính đạo hàm \\(y'_x\\) tại \\(t = \\frac{\\pi}{2}\\) của hàm tham số \\(\\begin{cases} x = t - \\sin t \\\\ y = 1 - \\cos t \\end{cases}\\).",
    "options": [
      "\\(0\\).",
      "\\(1\\).",
      "\\(-1\\).",
      "\\(2\\)."
    ],
    "correct": 1,
    "explanation": "Ta có \\(x'_t = 1 - \\cos t\\), \\(y'_t = \\sin t\\). Tại \\(t = \\frac{\\pi}{2}\\): \\(y'_x = \\frac{\\sin\\frac{\\pi}{2}}{1 - \\cos\\frac{\\pi}{2}} = \\frac{1}{1} = 1\\)."
  },
  {
    "id": "C2_V19",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm tham số cấp 2",
    "question": "Tính \\(y''_{xx}\\) tại \\(t = 0\\) của hàm tham số \\(\\begin{cases} x = 2t + 1 \\\\ y = t^2 + e^t \\end{cases}\\).",
    "options": [
      "\\(3\\).",
      "\\(\\frac{3}{2}\\).",
      "\\(\\frac{3}{4}\\).",
      "\\(\\frac{1}{4}\\)."
    ],
    "correct": 2,
    "explanation": "Ta có \\(x'_t = 2\\), \\(y'_t = 2t + e^t \\Rightarrow y'_x = t + \\frac{1}{2}e^t\\). Suy ra \\((y'_x)'_t = 1 + \\frac{1}{2}e^t\\), nên \\(y''_{xx}(0) = \\frac{1 + 1/2}{2} = \\frac{3}{4}\\)."
  },
  {
    "id": "C2_V20",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm ẩn",
    "question": "Cho hàm ẩn \\(y = y(x)\\) xác định bởi \\(x^2 + xy + y^2 = 7\\). Tính \\(y'(1)\\) tại điểm \\((1; 2)\\).",
    "options": [
      "\\(\\frac{4}{5}\\).",
      "\\(-\\frac{5}{4}\\).",
      "\\(\\frac{5}{4}\\).",
      "\\(-\\frac{4}{5}\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(F(x,y) = x^2 + xy + y^2 - 7 = 0\\). Áp dụng \\(y' = -\\frac{F'_x}{F'_y} = -\\frac{2x + y}{x + 2y}\\). Tại \\((1; 2)\\): \\(y' = -\\frac{2 + 2}{1 + 4} = -\\frac{4}{5}\\)."
  },
  {
    "id": "C2_V21",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm ẩn",
    "question": "Cho hàm ẩn \\(y = y(x)\\) xác định bởi \\(e^{xy} + x^2 - 2y = 2\\). Tính \\(y'(1)\\) tại điểm \\((1; 0)\\).",
    "options": [
      "\\(2\\).",
      "\\(-2\\).",
      "\\(1\\).",
      "\\(-1\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(F(x,y) = e^{xy} + x^2 - 2y - 2 = 0\\). Dùng \\(y' = -\\frac{F'_x}{F'_y} = -\\frac{y e^{xy} + 2x}{x e^{xy} - 2}\\). Tại \\((1; 0)\\): \\(y' = -\\frac{0 + 2}{1 - 2} = 2\\)."
  },
  {
    "id": "C2_V22",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm ẩn",
    "question": "Cho hàm ẩn \\(y = y(x)\\) xác định bởi \\(x^3 + y^3 - 3xy = 1\\). Tính \\(y'(1)\\) tại điểm \\((1; 0)\\).",
    "options": [
      "\\(-1\\).",
      "\\(1\\).",
      "\\(3\\).",
      "\\(-3\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(F(x,y) = x^3 + y^3 - 3xy - 1 = 0\\). Áp dụng \\(y' = -\\frac{F'_x}{F'_y} = -\\frac{3x^2 - 3y}{3y^2 - 3x}\\). Tại \\((1; 0)\\): \\(y' = -\\frac{3}{-3} = 1\\)."
  },
  {
    "id": "C2_V23",
    "chapter": 2,
    "methodId": "c2_param_imp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Hàm ẩn",
    "question": "Cho hàm ẩn \\(y = y(x)\\) xác định bởi \\(\\sin(xy) + 2y = 3x + 2\\). Tính \\(y'(0)\\) tại điểm \\((0; 1)\\).",
    "options": [
      "\\(\\frac{3}{2}\\).",
      "\\(2\\).",
      "\\(1\\).",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(F(x,y) = \\sin(xy) + 2y - 3x - 2 = 0\\). Áp dụng \\(y' = -\\frac{F'_x}{F'_y} = -\\frac{y\\cos(xy) - 3}{x\\cos(xy) + 2}\\). Tại \\((0; 1)\\): \\(y' = -\\frac{1 - 3}{0 + 2} = 1\\)."
  },
  {
    "id": "C2_V24",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm cấp n",
    "question": "Tính đạo hàm cấp \\(n\\) của hàm số \\(y = \\frac{1}{2x - 1}\\).",
    "options": [
      "\\(\\frac{(-1)^n n!}{(2x-1)^{n+1}}\\).",
      "\\(\\frac{2^n n!}{(2x-1)^{n+1}}\\).",
      "\\(\\frac{(-1)^{n-1} 2^n n!}{(2x-1)^{n+1}}\\).",
      "\\(\\frac{(-1)^n 2^n n!}{(2x-1)^{n+1}}\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng trực tiếp công thức chuẩn \\(\\left(\\frac{1}{ax+b}\\right)^{(n)} = \\frac{(-1)^n n! a^n}{(ax+b)^{n+1}}\\) với \\(a = 2,\\; b = -1\\): \\(y^{(n)} = \\frac{(-1)^n 2^n n!}{(2x-1)^{n+1}}\\)."
  },
  {
    "id": "C2_V25",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm cấp n",
    "question": "Tính đạo hàm cấp \\(n\\) (\\(n \\ge 1\\)) tại \\(x = 0\\) của hàm số \\(y = \\ln(1 + 2x)\\).",
    "options": [
      "\\((-1)^{n-1} 2^n (n-1)!\\).",
      "\\((-1)^n 2^n (n-1)!\\).",
      "\\((-1)^{n-1} 2^n n!\\).",
      "\\(2^n (n-1)!\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng công thức chuẩn \\((\\ln(ax+b))^{(n)} = \\frac{(-1)^{n-1}(n-1)! a^n}{(ax+b)^n}\\) với \\(a = 2,\\; b = 1\\): tại \\(x = 0\\) ta được \\(y^{(n)}(0) = (-1)^{n-1} 2^n (n-1)!\\)."
  },
  {
    "id": "C2_V26",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm cấp n",
    "question": "Tính đạo hàm cấp \\(n\\) của hàm số \\(y = \\frac{1}{x^2 - 4}\\).",
    "options": [
      "\\(\\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-2)^{n+1}} - \\frac{1}{(x+2)^{n+1}}\\right]\\).",
      "\\(\\frac{(-1)^n n!}{4}\\left[\\frac{1}{(x-2)^{n+1}} - \\frac{1}{(x+2)^{n+1}}\\right]\\).",
      "\\(\\frac{(-1)^n n!}{4}\\left[\\frac{1}{(x-2)^{n+1}} + \\frac{1}{(x+2)^{n+1}}\\right]\\).",
      "\\(\\frac{n!}{4}\\left[\\frac{1}{(x-2)^{n+1}} - \\frac{1}{(x+2)^{n+1}}\\right]\\)."
    ],
    "correct": 1,
    "explanation": "Tách thành tổng phân thức đơn giản: \\(y = \\frac{1}{4}\\left(\\frac{1}{x-2} - \\frac{1}{x+2}\\right)\\). Áp dụng \\(\\left(\\frac{1}{x+c}\\right)^{(n)} = \\frac{(-1)^n n!}{(x+c)^{n+1}}\\) ta thu được đáp án."
  },
  {
    "id": "C2_V27",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm cấp n",
    "question": "Tính đạo hàm cấp \\(n\\) của hàm số \\(y = \\cos(3x + 1)\\).",
    "options": [
      "\\(3^n \\sin\\left(3x + 1 + n\\frac{\\pi}{2}\\right)\\).",
      "\\((-3)^n \\cos\\left(3x + 1 + n\\frac{\\pi}{2}\\right)\\).",
      "\\(3^n \\cos\\left(3x + 1 + n\\frac{\\pi}{2}\\right)\\).",
      "\\(3^{n-1} \\cos\\left(3x + 1 + n\\frac{\\pi}{2}\\right)\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng trực tiếp công thức chuẩn \\((\\cos(ax+b))^{(n)} = a^n \\cos\\left(ax + b + n\\frac{\\pi}{2}\\right)\\) với \\(a = 3,\\; b = 1\\)."
  },
  {
    "id": "C2_V28",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm cấp n",
    "question": "Tính đạo hàm cấp \\(n\\) của hàm số \\(y = \\frac{x}{x^2 - 1}\\).",
    "options": [
      "\\((-1)^n n!\\left[\\frac{1}{(x-1)^{n+1}} + \\frac{1}{(x+1)^{n+1}}\\right]\\).",
      "\\(\\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} - \\frac{1}{(x+1)^{n+1}}\\right]\\).",
      "\\(\\frac{n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} + \\frac{1}{(x+1)^{n+1}}\\right]\\).",
      "\\(\\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x-1)^{n+1}} + \\frac{1}{(x+1)^{n+1}}\\right]\\)."
    ],
    "correct": 3,
    "explanation": "Tách phân thức: \\(\\frac{x}{x^2-1} = \\frac{1}{2}\\left(\\frac{1}{x-1} + \\frac{1}{x+1}\\right)\\). Lấy đạo hàm cấp \\(n\\) từng số hạng theo công thức \\(\\left(\\frac{1}{x+c}\\right)^{(n)} = \\frac{(-1)^n n!}{(x+c)^{n+1}}\\)."
  },
  {
    "id": "C2_V29",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm cấp cao",
    "question": "Tính vi phân cấp ba \\(d^3y\\) của hàm số \\(y = \\frac{1}{1 - 2x}\\).",
    "options": [
      "\\(\\frac{48}{(1-2x)^4}dx^3\\).",
      "\\(-\\frac{48}{(1-2x)^4}dx^3\\).",
      "\\(\\frac{24}{(1-2x)^4}dx^3\\).",
      "\\(\\frac{6}{(1-2x)^4}dx^3\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng \\(\\left(\\frac{1}{ax+b}\\right)^{(3)} = \\frac{(-1)^3 3! a^3}{(ax+b)^4}\\) với \\(a = -2,\\; b = 1\\): \\(y''' = \\frac{(-1)\\cdot 6\\cdot (-8)}{(1-2x)^4} = \\frac{48}{(1-2x)^4}\\). Vậy \\(d^3y = \\frac{48}{(1-2x)^4}dx^3\\)."
  },
  {
    "id": "C2_V30",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm cấp cao",
    "question": "Tính \\(y^{(5)}(0)\\) của hàm số \\(y = e^{-2x}\\).",
    "options": [
      "\\(32\\).",
      "\\(-32\\).",
      "\\(-16\\).",
      "\\(-64\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng \\((e^{ax})^{(n)} = a^n e^{ax}\\) với \\(a = -2,\\; n = 5\\): \\(y^{(5)}(0) = (-2)^5 e^0 = -32\\)."
  },
  {
    "id": "C2_V31",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Công thức Leibniz",
    "question": "Tính \\(y^{(10)}(0)\\) của hàm số \\(y = (x^2 + 1)e^{2x}\\).",
    "options": [
      "\\(2^{10}\\cdot 23\\).",
      "\\(2^{10}\\cdot 46\\).",
      "\\(2^{8}\\cdot 94\\).",
      "\\(2^{9}\\cdot 45\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng công thức Leibniz với \\(u = x^2 + 1,\\; v = e^{2x}\\) (chỉ còn \\(k = 0, 1, 2\\)): \\(y^{(10)}(0) = C_{10}^0(1)\\cdot 2^{10} + C_{10}^1(0)\\cdot 2^9 + C_{10}^2(2)\\cdot 2^8 = 2^{10} + 90\\cdot 2^8 = 2^8(4 + 90) = 94\\cdot 2^8\\)."
  },
  {
    "id": "C2_V32",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Công thức Leibniz",
    "question": "Tính đạo hàm cấp \\(n\\) của hàm số \\(y = (2x - 3)e^{-x}\\).",
    "options": [
      "\\((-1)^n (2x - 3 + 2n)e^{-x}\\).",
      "\\((-1)^{n-1} (2x - 3 - 2n)e^{-x}\\).",
      "\\((-1)^n (2x - 3 - n)e^{-x}\\).",
      "\\((-1)^n (2x - 3 - 2n)e^{-x}\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng Leibniz với \\(u = 2x - 3,\\; v = e^{-x}\\): \\(y^{(n)} = (2x - 3)(-1)^n e^{-x} + n\\cdot 2\\cdot (-1)^{n-1}e^{-x} = (-1)^n(2x - 3 - 2n)e^{-x}\\)."
  },
  {
    "id": "C2_V33",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Công thức Leibniz",
    "question": "Tính \\(y^{(8)}(0)\\) của hàm số \\(y = x^2 \\cos x\\).",
    "options": [
      "\\(-56\\).",
      "\\(56\\).",
      "\\(-28\\).",
      "\\(28\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng Leibniz với \\(u = x^2,\\; v = \\cos x\\) tại \\(x = 0\\): chỉ còn số hạng \\(k = 2\\) khác \\(0\\). \\(y^{(8)}(0) = C_8^2 \\cdot 2 \\cdot (\\cos x)^{(6)}\\big|_{x=0} = 28 \\cdot 2 \\cdot \\cos(3\\pi) = -56\\)."
  },
  {
    "id": "C2_V34",
    "chapter": 2,
    "methodId": "c2_high_deriv",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Đạo hàm cấp cao",
    "question": "Tính đạo hàm cấp \\(n\\) của hàm số \\(y = \\sin^2 x\\).",
    "options": [
      "\\(2^{n-1}\\cos\\left(2x + n\\frac{\\pi}{2}\\right)\\).",
      "\\(-2^{n-1}\\cos\\left(2x + n\\frac{\\pi}{2}\\right)\\).",
      "\\(-2^n\\cos\\left(2x + n\\frac{\\pi}{2}\\right)\\).",
      "\\(2^n\\sin\\left(2x + n\\frac{\\pi}{2}\\right)\\)."
    ],
    "correct": 1,
    "explanation": "Hạ bậc \\(y = \\frac{1 - \\cos 2x}{2}\\) rồi áp dụng trực tiếp công thức \\((\\cos 2x)^{(n)} = 2^n\\cos\\left(2x + n\\frac{\\pi}{2}\\right)\\): \\(y^{(n)} = -\\frac{1}{2}\\cdot 2^n\\cos\\left(2x + n\\frac{\\pi}{2}\\right) = -2^{n-1}\\cos\\left(2x + n\\frac{\\pi}{2}\\right)\\)."
  },
  {
    "id": "C2_V35",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - L'Hospital",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{e^{2x} - 1 - 2x}{x^2}\\).",
    "options": [
      "\\(1\\).",
      "\\(4\\).",
      "\\(2\\).",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(\\frac{0}{0}\\). Áp dụng quy tắc L'Hospital hai lần: \\(I = \\lim_{x\\to 0}\\frac{2e^{2x} - 2}{2x} = \\lim_{x\\to 0}\\frac{4e^{2x}}{2} = 2\\)."
  },
  {
    "id": "C2_V36",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - L'Hospital",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\sin 2x - 2x}{x^3}\\).",
    "options": [
      "\\(-\\frac{2}{3}\\).",
      "\\(\\frac{4}{3}\\).",
      "\\(-\\frac{1}{3}\\).",
      "\\(-\\frac{4}{3}\\)."
    ],
    "correct": 3,
    "explanation": "Dạng \\(\\frac{0}{0}\\). Áp dụng quy tắc L'Hospital ba lần: \\(I = \\lim_{x\\to 0}\\frac{2\\cos 2x - 2}{3x^2} = \\lim_{x\\to 0}\\frac{-4\\sin 2x}{6x} = \\lim_{x\\to 0}\\frac{-8\\cos 2x}{6} = -\\frac{4}{3}\\)."
  },
  {
    "id": "C2_V37",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - L'Hospital",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\frac{\\ln(1 + 3x) - 3x}{x^2}\\).",
    "options": [
      "\\(-\\frac{9}{2}\\).",
      "\\(\\frac{9}{2}\\).",
      "\\(-\\frac{3}{2}\\).",
      "\\(-9\\)."
    ],
    "correct": 0,
    "explanation": "Dạng \\(\\frac{0}{0}\\). Áp dụng quy tắc L'Hospital hai lần: \\(I = \\lim_{x\\to 0}\\frac{\\frac{3}{1+3x} - 3}{2x} = \\lim_{x\\to 0}\\frac{-9}{2(1+3x)^2} = -\\frac{9}{2}\\)."
  },
  {
    "id": "C2_V38",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - L'Hospital",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0^+} x^2 \\ln x\\).",
    "options": [
      "\\(-\\infty\\).",
      "\\(0\\).",
      "\\(-1\\).",
      "\\(1\\)."
    ],
    "correct": 1,
    "explanation": "Đưa về dạng \\(\\frac{\\infty}{\\infty}\\) rồi áp dụng L'Hospital: \\(I = \\lim_{x\\to 0^+}\\frac{\\ln x}{x^{-2}} = \\lim_{x\\to 0^+}\\frac{1/x}{-2x^{-3}} = \\lim_{x\\to 0^+}\\left(-\\frac{x^2}{2}\\right) = 0\\)."
  },
  {
    "id": "C2_V39",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - L'Hospital",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0^+} x^{2x}\\).",
    "options": [
      "\\(0\\).",
      "\\(e^2\\).",
      "\\(1\\).",
      "\\(e^{-2}\\)."
    ],
    "correct": 2,
    "explanation": "Dạng \\(0^0\\). Đặt \\(\\ln I = \\lim_{x\\to 0^+} 2x\\ln x = \\lim_{x\\to 0^+}\\frac{2\\ln x}{1/x}\\). Áp dụng L'Hospital: \\(\\ln I = \\lim_{x\\to 0^+}\\frac{2/x}{-1/x^2} = \\lim_{x\\to 0^+}(-2x) = 0 \\Rightarrow I = e^0 = 1\\)."
  },
  {
    "id": "C2_V40",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - L'Hospital",
    "question": "Tính giới hạn \\(I = \\lim_{x\\to 0}\\left(\\frac{1}{x} - \\frac{1}{e^x - 1}\\right)\\).",
    "options": [
      "\\(0\\).",
      "\\(-\\frac{1}{2}\\).",
      "\\(1\\).",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Quy đồng đưa về dạng \\(\\frac{0}{0}\\) rồi dùng L'Hospital hai lần: \\(I = \\lim_{x\\to 0}\\frac{e^x - 1 - x}{x(e^x - 1)} = \\lim_{x\\to 0}\\frac{e^x - 1}{e^x - 1 + xe^x} = \\lim_{x\\to 0}\\frac{e^x}{2e^x + xe^x} = \\frac{1}{2}\\)."
  },
  {
    "id": "C2_V41",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Khai triển Maclaurin",
    "question": "Tìm hệ số của \\(x^3\\) trong khai triển Maclaurin của hàm số \\(f(x) = e^{2x}\\).",
    "options": [
      "\\(\\frac{4}{3}\\).",
      "\\(\\frac{8}{3}\\).",
      "\\(\\frac{2}{3}\\).",
      "\\(4\\)."
    ],
    "correct": 0,
    "explanation": "Thay \\(u = 2x\\) vào chuỗi Maclaurin chuẩn \\(e^u = \\sum_{k=0}^\\infty \\frac{u^k}{k!}\\): hệ số của \\(x^3\\) là \\(\\frac{2^3}{3!} = \\frac{8}{6} = \\frac{4}{3}\\)."
  },
  {
    "id": "C2_V42",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Khai triển Maclaurin",
    "question": "Tìm hệ số của \\(x^4\\) trong khai triển Maclaurin của hàm số \\(f(x) = \\cos 2x\\).",
    "options": [
      "\\(-\\frac{2}{3}\\).",
      "\\(\\frac{2}{3}\\).",
      "\\(\\frac{4}{3}\\).",
      "\\(\\frac{1}{3}\\)."
    ],
    "correct": 1,
    "explanation": "Thay \\(u = 2x\\) vào chuỗi chuẩn \\(\\cos u = 1 - \\frac{u^2}{2!} + \\frac{u^4}{4!} - \\cdots\\): hệ số của \\(x^4\\) là \\(\\frac{2^4}{4!} = \\frac{16}{24} = \\frac{2}{3}\\)."
  },
  {
    "id": "C2_V43",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Khai triển Maclaurin",
    "question": "Tìm hệ số của \\(x^3\\) trong khai triển Maclaurin của hàm số \\(f(x) = \\ln(1 - 2x)\\).",
    "options": [
      "\\(\\frac{8}{3}\\).",
      "\\(-\\frac{4}{3}\\).",
      "\\(-\\frac{8}{3}\\).",
      "\\(-8\\)."
    ],
    "correct": 2,
    "explanation": "Thay \\(u = -2x\\) vào chuỗi chuẩn \\(\\ln(1+u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} - \\cdots\\): hệ số của \\(x^3\\) là \\(\\frac{(-2)^3}{3} = -\\frac{8}{3}\\)."
  },
  {
    "id": "C2_V44",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Khai triển Maclaurin",
    "question": "Tìm hệ số của \\(x^2\\) trong khai triển Maclaurin của hàm số \\(f(x) = \\frac{1}{2 - x}\\).",
    "options": [
      "\\(\\frac{1}{2}\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(-\\frac{1}{8}\\).",
      "\\(\\frac{1}{8}\\)."
    ],
    "correct": 3,
    "explanation": "Viết \\(f(x) = \\frac{1}{2}\\cdot\\frac{1}{1 - \\frac{x}{2}}\\) và thay \\(u = \\frac{x}{2}\\) vào \\(\\frac{1}{1-u} = \\sum_{k=0}^\\infty u^k\\): hệ số của \\(x^2\\) là \\(\\frac{1}{2}\\cdot\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{8}\\)."
  },
  {
    "id": "C2_V45",
    "chapter": 2,
    "methodId": "c2_lhop_taylor",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.2 - Khai triển Maclaurin",
    "question": "Tìm hệ số của \\(x^3\\) trong khai triển Maclaurin của hàm số \\(f(x) = \\sin 3x\\).",
    "options": [
      "\\(-\\frac{9}{2}\\).",
      "\\(\\frac{9}{2}\\).",
      "\\(-\\frac{27}{2}\\).",
      "\\(-\\frac{3}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Thay \\(u = 3x\\) vào chuỗi chuẩn \\(\\sin u = u - \\frac{u^3}{3!} + \\cdots\\): hệ số của \\(x^3\\) là \\(-\\frac{3^3}{6} = -\\frac{9}{2}\\)."
  },
  {
    "id": "C3_V01",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Nguyên hàm đổi biến",
    "question": "Tính tích phân bất định \\(I = \\int \\frac{dx}{4x^2 + 9}\\).",
    "options": [
      "\\(\\frac{1}{6}\\arctan\\frac{2x}{3} + C\\).",
      "\\(\\frac{1}{3}\\arctan\\frac{2x}{3} + C\\).",
      "\\(\\frac{1}{12}\\arctan\\frac{2x}{3} + C\\).",
      "\\(\\frac{1}{6}\\arctan\\frac{4x}{9} + C\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(u = 2x \\Rightarrow dx = \\frac{du}{2}\\): \\(I = \\frac{1}{2}\\int\\frac{du}{u^2 + 3^2} = \\frac{1}{2}\\cdot\\frac{1}{3}\\arctan\\frac{u}{3} + C = \\frac{1}{6}\\arctan\\frac{2x}{3} + C\\)."
  },
  {
    "id": "C3_V02",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Nguyên hàm đổi biến",
    "question": "Tính tích phân bất định \\(I = \\int \\frac{dx}{\\sqrt{9 - 4x^2}}\\).",
    "options": [
      "\\(\\frac{1}{3}\\arcsin\\frac{2x}{3} + C\\).",
      "\\(\\frac{1}{2}\\arcsin\\frac{2x}{3} + C\\).",
      "\\(\\frac{1}{6}\\arcsin\\frac{2x}{3} + C\\).",
      "\\(\\arcsin\\frac{2x}{3} + C\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(u = 2x \\Rightarrow dx = \\frac{du}{2}\\): \\(I = \\frac{1}{2}\\int\\frac{du}{\\sqrt{3^2 - u^2}} = \\frac{1}{2}\\arcsin\\frac{2x}{3} + C\\)."
  },
  {
    "id": "C3_V03",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Nguyên hàm đổi biến",
    "question": "Tính tích phân bất định \\(I = \\int \\frac{\\ln^2 x}{x}dx\\).",
    "options": [
      "\\(\\frac{1}{2}\\ln^2 x + C\\).",
      "\\(\\ln^3 x + C\\).",
      "\\(\\frac{1}{3}\\ln^3 x + C\\).",
      "\\(\\frac{2\\ln x}{x^2} + C\\)."
    ],
    "correct": 2,
    "explanation": "Đưa vào vi phân \\(du = \\frac{dx}{x}\\) với \\(u = \\ln x\\): \\(I = \\int u^2 du = \\frac{u^3}{3} + C = \\frac{1}{3}\\ln^3 x + C\\)."
  },
  {
    "id": "C3_V04",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Nguyên hàm từng phần",
    "question": "Tính tích phân bất định \\(I = \\int x e^{2x} dx\\).",
    "options": [
      "\\(\\left(\\frac{x}{2} + \\frac{1}{4}\\right)e^{2x} + C\\).",
      "\\(\\left(2x - 1\\right)e^{2x} + C\\).",
      "\\(\\left(\\frac{x}{2} - \\frac{1}{2}\\right)e^{2x} + C\\).",
      "\\(\\left(\\frac{x}{2} - \\frac{1}{4}\\right)e^{2x} + C\\)."
    ],
    "correct": 3,
    "explanation": "Tích phân từng phần: đặt \\(u = x,\\; dv = e^{2x}dx \\Rightarrow du = dx,\\; v = \\frac{1}{2}e^{2x}\\). Suy ra \\(I = \\frac{x}{2}e^{2x} - \\frac{1}{2}\\int e^{2x}dx = \\left(\\frac{x}{2} - \\frac{1}{4}\\right)e^{2x} + C\\)."
  },
  {
    "id": "C3_V05",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Nguyên hàm hữu tỉ",
    "question": "Tính tích phân bất định \\(I = \\int \\frac{dx}{x^2 - 9}\\).",
    "options": [
      "\\(\\frac{1}{6}\\ln\\left|\\frac{x-3}{x+3}\\right| + C\\).",
      "\\(\\frac{1}{3}\\ln\\left|\\frac{x-3}{x+3}\\right| + C\\).",
      "\\(\\frac{1}{6}\\ln\\left|\\frac{x+3}{x-3}\\right| + C\\).",
      "\\(\\frac{1}{6}\\arctan\\frac{x}{3} + C\\)."
    ],
    "correct": 0,
    "explanation": "Tách thành tổng phân thức đơn giản: \\(\\frac{1}{x^2-9} = \\frac{1}{6}\\left(\\frac{1}{x-3} - \\frac{1}{x+3}\\right)\\). Lấy nguyên hàm được \\(I = \\frac{1}{6}\\ln\\left|\\frac{x-3}{x+3}\\right| + C\\)."
  },
  {
    "id": "C3_V06",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Nguyên hàm đổi biến",
    "question": "Tính tích phân bất định \\(I = \\int \\frac{x}{x^2 + 5}dx\\).",
    "options": [
      "\\(\\ln(x^2 + 5) + C\\).",
      "\\(\\frac{1}{2}\\ln(x^2 + 5) + C\\).",
      "\\(\\frac{1}{\\sqrt{5}}\\arctan\\frac{x}{\\sqrt{5}} + C\\).",
      "\\(2\\ln(x^2 + 5) + C\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(u = x^2 + 5 \\Rightarrow du = 2x dx\\): \\(I = \\frac{1}{2}\\int\\frac{du}{u} = \\frac{1}{2}\\ln(x^2+5) + C\\)."
  },
  {
    "id": "C3_V07",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân xác định",
    "question": "Tính tích phân xác định \\(I = \\int_0^1 x e^{-x} dx\\).",
    "options": [
      "\\(1 - \\frac{1}{e}\\).",
      "\\(\\frac{2}{e}\\).",
      "\\(1 - \\frac{2}{e}\\).",
      "\\(1 + \\frac{2}{e}\\)."
    ],
    "correct": 2,
    "explanation": "Từng phần với \\(u = x,\\; dv = e^{-x}dx\\): \\(I = \\left[-xe^{-x}\\right]_0^1 + \\int_0^1 e^{-x}dx = -\\frac{1}{e} + \\left(1 - \\frac{1}{e}\\right) = 1 - \\frac{2}{e}\\)."
  },
  {
    "id": "C3_V08",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân xác định",
    "question": "Tính tích phân xác định \\(I = \\int_1^e \\frac{\\ln x}{x} dx\\).",
    "options": [
      "\\(1\\).",
      "\\(\\frac{e}{2}\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(u = \\ln x \\Rightarrow du = \\frac{dx}{x}\\), đổi cận \\(x=1\\to u=0,\\; x=e\\to u=1\\): \\(I = \\int_0^1 u\\,du = \\frac{1}{2}\\)."
  },
  {
    "id": "C3_V09",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân xác định",
    "question": "Tính tích phân xác định \\(I = \\int_0^{\\pi/4} \\tan^2 x\\,dx\\).",
    "options": [
      "\\(1 - \\frac{\\pi}{4}\\).",
      "\\(\\frac{\\pi}{4} - 1\\).",
      "\\(1 + \\frac{\\pi}{4}\\).",
      "\\(\\frac{1}{2} - \\frac{\\pi}{4}\\)."
    ],
    "correct": 0,
    "explanation": "Viết \\(\\tan^2 x = \\frac{1}{\\cos^2 x} - 1\\): \\(I = \\left[\\tan x - x\\right]_0^{\\pi/4} = 1 - \\frac{\\pi}{4}\\)."
  },
  {
    "id": "C3_V10",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân xác định",
    "question": "Tính tích phân xác định \\(I = \\int_0^{\\pi/2} \\sin^3 x\\cos x\\,dx\\).",
    "options": [
      "\\(\\frac{1}{2}\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(\\frac{1}{3}\\).",
      "\\(\\frac{3}{4}\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(u = \\sin x \\Rightarrow du = \\cos x\\,dx\\), đổi cận \\(u \\in [0; 1]\\): \\(I = \\int_0^1 u^3 du = \\frac{1}{4}\\)."
  },
  {
    "id": "C3_V11",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân xác định",
    "question": "Tính tích phân xác định \\(I = \\int_1^2 \\frac{2x + 1}{x^2 + x}dx\\).",
    "options": [
      "\\(\\ln 6\\).",
      "\\(\\ln 2\\).",
      "\\(\\ln 3\\).",
      "\\(\\frac{1}{2}\\ln 3\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(u = x^2 + x \\Rightarrow du = (2x+1)dx\\): \\(I = \\left[\\ln|x^2+x|\\right]_1^2 = \\ln 6 - \\ln 2 = \\ln 3\\)."
  },
  {
    "id": "C3_V12",
    "chapter": 3,
    "methodId": "c3_indef_def",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân xác định",
    "question": "Tính tích phân xác định \\(I = \\int_0^1 \\frac{dx}{\\sqrt{4 - x^2}}\\).",
    "options": [
      "\\(\\frac{\\pi}{3}\\).",
      "\\(\\frac{\\pi}{4}\\).",
      "\\(\\frac{\\pi}{12}\\).",
      "\\(\\frac{\\pi}{6}\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng nguyên hàm chuẩn \\(\\int\\frac{dx}{\\sqrt{a^2-x^2}} = \\arcsin\\frac{x}{a} + C\\) với \\(a = 2\\): \\(I = \\left[\\arcsin\\frac{x}{2}\\right]_0^1 = \\arcsin\\frac{1}{2} = \\frac{\\pi}{6}\\)."
  },
  {
    "id": "C3_V13",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 1",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty} e^{-3x} dx\\).",
    "options": [
      "\\(\\frac{1}{3}\\).",
      "\\(3\\).",
      "\\(\\frac{1}{9}\\).",
      "Phân kỳ."
    ],
    "correct": 0,
    "explanation": "Tìm nguyên hàm rồi lấy giới hạn cận trên: \\(I = \\lim_{b\\to+\\infty}\\left[-\\frac{1}{3}e^{-3x}\\right]_0^b = 0 - \\left(-\\frac{1}{3}\\right) = \\frac{1}{3}\\)."
  },
  {
    "id": "C3_V14",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 1",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty}\\frac{dx}{x^2 + 4}\\).",
    "options": [
      "\\(\\frac{\\pi}{2}\\).",
      "\\(\\frac{\\pi}{4}\\).",
      "\\(\\frac{\\pi}{8}\\).",
      "\\(\\pi\\)."
    ],
    "correct": 1,
    "explanation": "Nguyên hàm là \\(\\frac{1}{2}\\arctan\\frac{x}{2}\\). Thế cận qua giới hạn: \\(I = \\lim_{b\\to+\\infty}\\left[\\frac{1}{2}\\arctan\\frac{x}{2}\\right]_0^b = \\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{\\pi}{4}\\)."
  },
  {
    "id": "C3_V15",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 1",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^{+\\infty} x e^{-2x} dx\\).",
    "options": [
      "\\(\\frac{1}{2}\\).",
      "\\(1\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(\\frac{1}{8}\\)."
    ],
    "correct": 2,
    "explanation": "Tích phân từng phần tìm nguyên hàm: \\(F(x) = -\\left(\\frac{x}{2} + \\frac{1}{4}\\right)e^{-2x}\\). Thế cận: \\(I = \\lim_{b\\to+\\infty}\\left[-\\left(\\frac{x}{2}+\\frac{1}{4}\\right)e^{-2x}\\right]_0^b = 0 - \\left(-\\frac{1}{4}\\right) = \\frac{1}{4}\\)."
  },
  {
    "id": "C3_V16",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 1",
    "question": "Tính tích phân suy rộng \\(I = \\int_2^{+\\infty}\\frac{dx}{(x - 1)^3}\\).",
    "options": [
      "\\(1\\).",
      "\\(\\frac{1}{4}\\).",
      "\\(\\frac{1}{3}\\).",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 3,
    "explanation": "Nguyên hàm là \\(F(x) = -\\frac{1}{2(x-1)^2}\\). Thế cận qua giới hạn: \\(I = \\lim_{b\\to+\\infty}\\left[-\\frac{1}{2(x-1)^2}\\right]_2^b = 0 - \\left(-\\frac{1}{2}\\right) = \\frac{1}{2}\\)."
  },
  {
    "id": "C3_V17",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 1",
    "question": "Tính tích phân suy rộng \\(I = \\int_e^{+\\infty}\\frac{dx}{x\\ln^2 x}\\).",
    "options": [
      "\\(1\\).",
      "\\(\\frac{1}{e}\\).",
      "\\(e\\).",
      "Phân kỳ."
    ],
    "correct": 0,
    "explanation": "Đặt \\(u = \\ln x \\Rightarrow du = \\frac{dx}{x}\\), nguyên hàm là \\(-\\frac{1}{\\ln x}\\). Thế cận: \\(I = \\lim_{b\\to+\\infty}\\left[-\\frac{1}{\\ln x}\\right]_e^b = 0 - (-1) = 1\\)."
  },
  {
    "id": "C3_V18",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 1",
    "question": "Tính tích phân suy rộng \\(I = \\int_{-\\infty}^{+\\infty}\\frac{dx}{x^2 + 9}\\).",
    "options": [
      "\\(\\frac{\\pi}{6}\\).",
      "\\(\\frac{\\pi}{3}\\).",
      "\\(\\frac{2\\pi}{3}\\).",
      "\\(\\pi\\)."
    ],
    "correct": 1,
    "explanation": "Nguyên hàm là \\(\\frac{1}{3}\\arctan\\frac{x}{3}\\). Thế hai cận suy rộng: \\(I = \\frac{1}{3}\\left(\\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right)\\right) = \\frac{\\pi}{3}\\)."
  },
  {
    "id": "C3_V19",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 2",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^2\\frac{dx}{\\sqrt{4 - x^2}}\\).",
    "options": [
      "\\(\\pi\\).",
      "\\(\\frac{\\pi}{4}\\).",
      "\\(\\frac{\\pi}{2}\\).",
      "Phân kỳ."
    ],
    "correct": 2,
    "explanation": "Điểm kỳ dị tại \\(x = 2\\). Nguyên hàm là \\(\\arcsin\\frac{x}{2}\\). Thế cận: \\(I = \\lim_{\\varepsilon\\to 0^+}\\left[\\arcsin\\frac{x}{2}\\right]_0^{2-\\varepsilon} = \\arcsin 1 - 0 = \\frac{\\pi}{2}\\)."
  },
  {
    "id": "C3_V20",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 2",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^1\\frac{dx}{\\sqrt[3]{x^2}}\\).",
    "options": [
      "\\(\\frac{3}{2}\\).",
      "\\(\\frac{1}{3}\\).",
      "Phân kỳ.",
      "\\(3\\)."
    ],
    "correct": 3,
    "explanation": "Điểm kỳ dị tại \\(x = 0\\). Nguyên hàm của \\(x^{-2/3}\\) là \\(3x^{1/3}\\). Thế cận: \\(I = \\lim_{\\varepsilon\\to 0^+}\\left[3x^{1/3}\\right]_\\varepsilon^1 = 3 - 0 = 3\\)."
  },
  {
    "id": "C3_V21",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 2",
    "question": "Tính tích phân suy rộng \\(I = \\int_1^5\\frac{dx}{\\sqrt{x - 1}}\\).",
    "options": [
      "\\(4\\).",
      "\\(2\\).",
      "\\(8\\).",
      "Phân kỳ."
    ],
    "correct": 0,
    "explanation": "Điểm kỳ dị tại \\(x = 1\\). Nguyên hàm là \\(2\\sqrt{x-1}\\). Thế cận: \\(I = \\lim_{\\varepsilon\\to 0^+}\\left[2\\sqrt{x-1}\\right]_{1+\\varepsilon}^5 = 2\\sqrt{4} - 0 = 4\\)."
  },
  {
    "id": "C3_V22",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 2",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^1 \\ln x\\,dx\\).",
    "options": [
      "\\(1\\).",
      "\\(-1\\).",
      "\\(0\\).",
      "Phân kỳ."
    ],
    "correct": 1,
    "explanation": "Điểm kỳ dị tại \\(x = 0\\). Từng phần được nguyên hàm \\(F(x) = x\\ln x - x\\). Thế cận: \\(I = \\lim_{\\varepsilon\\to 0^+}\\left[x\\ln x - x\\right]_\\varepsilon^1 = -1 - \\lim_{\\varepsilon\\to 0^+}(\\varepsilon\\ln\\varepsilon - \\varepsilon) = -1\\)."
  },
  {
    "id": "C3_V23",
    "chapter": 3,
    "methodId": "c3_imp_val",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Tích phân suy rộng loại 2",
    "question": "Tính tích phân suy rộng \\(I = \\int_0^1\\frac{dx}{(1 - x)^2}\\).",
    "options": [
      "\\(1\\).",
      "\\(2\\).",
      "Phân kỳ.",
      "\\(\\frac{1}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Điểm kỳ dị tại \\(x = 1\\). Nguyên hàm là \\(\\frac{1}{1-x}\\). Thế cận: \\(I = \\lim_{\\varepsilon\\to 0^+}\\left(\\frac{1}{\\varepsilon} - 1\\right) = +\\infty\\), vậy tích phân phân kỳ."
  },
  {
    "id": "C3_V24",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để tích phân \\(I = \\int_1^{+\\infty}\\frac{x + 2}{x^\\alpha + 1}dx\\) hội tụ.",
    "options": [
      "\\(\\alpha > 1\\).",
      "\\(\\alpha \\ge 2\\).",
      "\\(\\alpha < 2\\).",
      "\\(\\alpha > 2\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x\\to+\\infty\\): nếu \\(\\alpha > 0\\) thì \\(f(x) \\sim \\frac{1}{x^{\\alpha - 1}}\\), hội tụ \\(\\Leftrightarrow \\alpha - 1 > 1 \\Leftrightarrow \\alpha > 2\\). (Với \\(\\alpha \\le 0\\), \\(f(x) \\not\\to 0\\) nên phân kỳ)."
  },
  {
    "id": "C3_V25",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để tích phân \\(I = \\int_1^{+\\infty}\\frac{\\sqrt{x}}{x^p + 3}dx\\) hội tụ.",
    "options": [
      "\\(p > \\frac{3}{2}\\).",
      "\\(p > \\frac{1}{2}\\).",
      "\\(p \\ge \\frac{3}{2}\\).",
      "\\(p > 1\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to+\\infty\\), với \\(p > 0\\) ta có \\(f(x) \\sim \\frac{1}{x^{p - 1/2}}\\). Hội tụ \\(\\Leftrightarrow p - \\frac{1}{2} > 1 \\Leftrightarrow p > \\frac{3}{2}\\)."
  },
  {
    "id": "C3_V26",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để tích phân \\(I = \\int_2^{+\\infty}\\frac{dx}{x(\\ln x)^{2p - 1}}\\) hội tụ.",
    "options": [
      "\\(p > \\frac{1}{2}\\).",
      "\\(p > 1\\).",
      "\\(p \\ge 1\\).",
      "\\(p < 1\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(t = \\ln x\\) đưa về \\(\\int_{\\ln 2}^{+\\infty}\\frac{dt}{t^{2p-1}}\\). Tích phân mẫu hội tụ \\(\\Leftrightarrow 2p - 1 > 1 \\Leftrightarrow p > 1\\)."
  },
  {
    "id": "C3_V27",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để tích phân \\(I = \\int_1^{+\\infty}\\frac{x^2 + 1}{x^{2\\alpha} + x}dx\\) hội tụ.",
    "options": [
      "\\(\\alpha > 1\\).",
      "\\(\\alpha > 2\\).",
      "\\(\\alpha > \\frac{3}{2}\\).",
      "\\(\\alpha > \\frac{5}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to+\\infty\\), để mẫu trội bậc \\(2\\alpha > 1\\) ta có \\(f(x) \\sim \\frac{1}{x^{2\\alpha - 2}}\\). Hội tụ \\(\\Leftrightarrow 2\\alpha - 2 > 1 \\Leftrightarrow \\alpha > \\frac{3}{2}\\)."
  },
  {
    "id": "C3_V28",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để tích phân \\(I = \\int_1^{+\\infty}\\ln\\left(1 + \\frac{1}{x^p}\\right)dx\\) hội tụ.",
    "options": [
      "\\(p > 0\\).",
      "\\(p \\ge 1\\).",
      "\\(p > 2\\).",
      "\\(p > 1\\)."
    ],
    "correct": 3,
    "explanation": "Với \\(p > 0\\), khi \\(x\\to+\\infty\\) ta có \\(\\frac{1}{x^p}\\to 0\\) nên \\(\\ln\\left(1+\\frac{1}{x^p}\\right) \\sim \\frac{1}{x^p}\\). Hội tụ \\(\\Leftrightarrow p > 1\\)."
  },
  {
    "id": "C3_V29",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để tích phân \\(I = \\int_1^{+\\infty}\\frac{\\arctan x}{x^p}dx\\) hội tụ.",
    "options": [
      "\\(p > 1\\).",
      "\\(p > 2\\).",
      "\\(p > 0\\).",
      "\\(p \\ge 1\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to+\\infty\\), \\(\\arctan x \\to \\frac{\\pi}{2}\\) nên \\(f(x) \\sim \\frac{\\pi}{2x^p}\\). Tích phân hội tụ \\(\\Leftrightarrow p > 1\\)."
  },
  {
    "id": "C3_V30",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{x + 1}{\\sqrt{x^5 + 2x^2 + 1}}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{5/2}}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x\\to+\\infty\\), rút bậc trội nhất: \\(f(x) \\sim \\frac{x}{x^{5/2}} = \\frac{1}{x^{3/2}}\\). Vì \\(\\alpha = \\frac{3}{2} > 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_V31",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\sin\\frac{2}{x}\\,dx\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{2}{x}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{2}{x^2}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{2}{x}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{2}{x^2}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to+\\infty\\), \\(\\frac{2}{x}\\to 0\\) nên thay VCB chuẩn \\(\\sin\\frac{2}{x} \\sim \\frac{2}{x}\\). Vì \\(\\alpha = 1 \\le 1\\) nên tích phân phân kỳ."
  },
  {
    "id": "C3_V32",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\left(e^{\\frac{1}{x^2}} - 1\\right)dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^2}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^2}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x\\to+\\infty\\), \\(\\frac{1}{x^2}\\to 0\\) nên \\(e^{1/x^2} - 1 \\sim \\frac{1}{x^2}\\). Vì \\(\\alpha = 2 > 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_V33",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{\\sqrt{x^2 + 3}}{x^2 + 5}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^2}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^2}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to+\\infty\\), rút bậc trội nhất: \\(f(x) \\sim \\frac{x}{x^2} = \\frac{1}{x}\\). Vì \\(\\alpha = 1 \\le 1\\) nên tích phân phân kỳ."
  },
  {
    "id": "C3_V34",
    "chapter": 3,
    "methodId": "c3_imp_conv1",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 1",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_1^{+\\infty}\\frac{x}{\\sqrt[3]{x^7 + 4x}}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{4/3}}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{4/3}}\\) khi \\(x\\to+\\infty\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{1/3}}\\) khi \\(x\\to+\\infty\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{7/3}}\\) khi \\(x\\to+\\infty\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x\\to+\\infty\\), rút bậc trội nhất: \\(f(x) \\sim \\frac{x}{x^{7/3}} = \\frac{1}{x^{4/3}}\\). Vì \\(\\alpha = \\frac{4}{3} > 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_V35",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để tích phân \\(I = \\int_0^1\\frac{dx}{x^{2\\alpha - 1}}\\) hội tụ.",
    "options": [
      "\\(\\alpha > 1\\).",
      "\\(\\alpha \\le 1\\).",
      "\\(\\alpha < 1\\).",
      "\\(\\alpha < \\frac{1}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Điểm kỳ dị tại \\(x = 0\\). So sánh trực tiếp với \\(\\int_0^1\\frac{dx}{x^p}\\): hội tụ \\(\\Leftrightarrow 2\\alpha - 1 < 1 \\Leftrightarrow \\alpha < 1\\)."
  },
  {
    "id": "C3_V36",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để tích phân \\(I = \\int_0^1\\frac{\\sin x}{x^\\alpha}dx\\) hội tụ.",
    "options": [
      "\\(\\alpha < 1\\).",
      "\\(\\alpha > 2\\).",
      "\\(\\alpha \\le 2\\).",
      "\\(\\alpha < 2\\)."
    ],
    "correct": 3,
    "explanation": "Khi \\(x\\to 0^+\\), thay VCB chuẩn \\(\\sin x \\sim x \\Rightarrow f(x) \\sim \\frac{1}{x^{\\alpha - 1}}\\). Hội tụ \\(\\Leftrightarrow \\alpha - 1 < 1 \\Leftrightarrow \\alpha < 2\\)."
  },
  {
    "id": "C3_V37",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để tích phân \\(I = \\int_0^1\\frac{1 - \\cos x}{x^\\alpha}dx\\) hội tụ.",
    "options": [
      "\\(\\alpha < 3\\).",
      "\\(\\alpha > 3\\).",
      "\\(\\alpha < 2\\).",
      "\\(\\alpha \\le 3\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(x\\to 0^+\\), thay VCB \\(1 - \\cos x \\sim \\frac{x^2}{2} \\Rightarrow f(x) \\sim \\frac{1}{2x^{\\alpha - 2}}\\). Hội tụ \\(\\Leftrightarrow \\alpha - 2 < 1 \\Leftrightarrow \\alpha < 3\\)."
  },
  {
    "id": "C3_V38",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để tích phân \\(I = \\int_0^1\\frac{\\sqrt{x}}{(e^x - 1)^\\alpha}dx\\) hội tụ.",
    "options": [
      "\\(\\alpha < \\frac{1}{2}\\).",
      "\\(\\alpha < \\frac{3}{2}\\).",
      "\\(\\alpha > \\frac{3}{2}\\).",
      "\\(\\alpha < 1\\)."
    ],
    "correct": 1,
    "explanation": "Khi \\(x\\to 0^+\\), \\(e^x - 1 \\sim x \\Rightarrow f(x) \\sim \\frac{x^{1/2}}{x^\\alpha} = \\frac{1}{x^{\\alpha - 1/2}}\\). Hội tụ \\(\\Leftrightarrow \\alpha - \\frac{1}{2} < 1 \\Leftrightarrow \\alpha < \\frac{3}{2}\\)."
  },
  {
    "id": "C3_V39",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để tích phân \\(I = \\int_0^1\\frac{\\ln(1 + x)}{x^{p + 1}}dx\\) hội tụ.",
    "options": [
      "\\(p < 2\\).",
      "\\(p > 1\\).",
      "\\(p < 1\\).",
      "\\(p < 0\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(x\\to 0^+\\), \\(\\ln(1+x) \\sim x \\Rightarrow f(x) \\sim \\frac{x}{x^{p+1}} = \\frac{1}{x^p}\\). Hội tụ \\(\\Leftrightarrow p < 1\\)."
  },
  {
    "id": "C3_V40",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để tích phân \\(I = \\int_1^2\\frac{dx}{(x - 1)^{3p - 2}}\\) hội tụ.",
    "options": [
      "\\(p > 1\\).",
      "\\(p < \\frac{2}{3}\\).",
      "\\(p \\le 1\\).",
      "\\(p < 1\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(t = x - 1 \\to 0^+\\), ta được \\(\\int_0^1\\frac{dt}{t^{3p-2}}\\). Hội tụ \\(\\Leftrightarrow 3p - 2 < 1 \\Leftrightarrow p < 1\\)."
  },
  {
    "id": "C3_V41",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{dx}{\\sqrt{\\sin 2x}}\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{\\sqrt{2}\\,x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{\\sqrt{2}\\,x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{2x}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{2x}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 0,
    "explanation": "Tại điểm kỳ dị \\(x = 0\\): \\(\\sin 2x \\sim 2x \\Rightarrow f(x) \\sim \\frac{1}{\\sqrt{2}\\,x^{1/2}}\\). Vì \\(\\alpha = \\frac{1}{2} < 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_V42",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{dx}{1 - \\cos x}\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{2}{x^2}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{2}{x^2}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{1/2}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 1,
    "explanation": "Tại \\(x \\to 0^+\\), thay VCB \\(1 - \\cos x \\sim \\frac{x^2}{2} \\Rightarrow f(x) \\sim \\frac{2}{x^2}\\). Vì \\(\\alpha = 2 \\ge 1\\) nên tích phân phân kỳ."
  },
  {
    "id": "C3_V43",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{\\sqrt[3]{x}}{\\ln(1 + x)}dx\\).",
    "options": [
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{2/3}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{4/3}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{2/3}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{4/3}}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 2,
    "explanation": "Tại \\(x \\to 0^+\\): \\(\\ln(1+x) \\sim x \\Rightarrow f(x) \\sim \\frac{x^{1/3}}{x} = \\frac{1}{x^{2/3}}\\). Vì \\(\\alpha = \\frac{2}{3} < 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C3_V44",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{x\\,dx}{e^{x^2} - 1}\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^2}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^2}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 3,
    "explanation": "Tại \\(x \\to 0^+\\): \\(e^{x^2} - 1 \\sim x^2 \\Rightarrow f(x) \\sim \\frac{x}{x^2} = \\frac{1}{x}\\). Vì \\(\\alpha = 1 \\ge 1\\) nên tích phân phân kỳ."
  },
  {
    "id": "C3_V45",
    "chapter": 3,
    "methodId": "c3_imp_conv2",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.3 - Hội tụ TPSR loại 2",
    "question": "Xét sự hội tụ của tích phân suy rộng \\(I = \\int_0^1\\frac{dx}{\\sqrt[3]{\\tan^2 x}}\\).",
    "options": [
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{2/3}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{2/3}}\\) khi \\(x\\to 0^+\\).",
      "Phân kỳ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to 0^+\\).",
      "Hội tụ, vì \\(f(x) \\sim \\frac{1}{x^{3/2}}\\) khi \\(x\\to 0^+\\)."
    ],
    "correct": 0,
    "explanation": "Tại \\(x \\to 0^+\\): \\(\\tan x \\sim x \\Rightarrow f(x) \\sim \\frac{1}{x^{2/3}}\\). Vì \\(\\alpha = \\frac{2}{3} < 1\\) nên tích phân hội tụ."
  },
  {
    "id": "C4_V01",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tổng chuỗi cấp số nhân",
    "question": "Tính tổng của chuỗi số \\(S = \\sum_{n=1}^{+\\infty}\\frac{3}{4^n}\\).",
    "options": [
      "\\(1\\).",
      "\\(4\\).",
      "\\(\\frac{3}{4}\\).",
      "\\(\\frac{4}{3}\\)."
    ],
    "correct": 0,
    "explanation": "Chuỗi cấp số nhân có \\(u_1 = \\frac{3}{4}\\) và công bội \\(q = \\frac{1}{4}\\) (\\(|q| < 1\\)): \\(S = \\frac{u_1}{1 - q} = \\frac{3/4}{3/4} = 1\\)."
  },
  {
    "id": "C4_V02",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tổng chuỗi cấp số nhân",
    "question": "Tính tổng của chuỗi số \\(S = \\sum_{n=0}^{+\\infty}\\frac{(-1)^n\\cdot 2}{3^n}\\).",
    "options": [
      "\\(3\\).",
      "\\(\\frac{3}{2}\\).",
      "\\(\\frac{2}{3}\\).",
      "\\(1\\)."
    ],
    "correct": 1,
    "explanation": "Chuỗi cấp số nhân với \\(u_0 = 2\\) và công bội \\(q = -\\frac{1}{3}\\) (\\(|q| < 1\\)): \\(S = \\frac{u_0}{1 - q} = \\frac{2}{1 + 1/3} = \\frac{3}{2}\\)."
  },
  {
    "id": "C4_V03",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tổng chuỗi lồng nhau",
    "question": "Tính tổng của chuỗi số \\(S = \\sum_{n=1}^{+\\infty}\\frac{1}{n(n + 2)}\\).",
    "options": [
      "\\(\\frac{1}{2}\\).",
      "\\(1\\).",
      "\\(\\frac{3}{4}\\).",
      "\\(\\frac{3}{2}\\)."
    ],
    "correct": 2,
    "explanation": "Tách hiệu lồng nhau \\(\\frac{1}{n(n+2)} = \\frac{1}{2}\\left(\\frac{1}{n} - \\frac{1}{n+2}\\right)\\). Tổng riêng \\(S_N = \\frac{1}{2}\\left(1 + \\frac{1}{2} - \\frac{1}{N+1} - \\frac{1}{N+2}\\right) \\to \\frac{3}{4}\\)."
  },
  {
    "id": "C4_V04",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tổng chuỗi lồng nhau",
    "question": "Tính tổng của chuỗi số \\(S = \\sum_{n=1}^{+\\infty}\\frac{2}{(2n + 1)(2n + 3)}\\).",
    "options": [
      "\\(\\frac{1}{2}\\).",
      "\\(1\\).",
      "\\(\\frac{2}{3}\\).",
      "\\(\\frac{1}{3}\\)."
    ],
    "correct": 3,
    "explanation": "Tách \\(\\frac{2}{(2n+1)(2n+3)} = \\frac{1}{2n+1} - \\frac{1}{2n+3}\\). Tổng riêng \\(S_N = \\frac{1}{3} - \\frac{1}{2N+3} \\to \\frac{1}{3}\\)."
  },
  {
    "id": "C4_V05",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tham số chuỗi dương",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{n + 3}{n^\\alpha + 2}\\) hội tụ.",
    "options": [
      "\\(\\alpha > 2\\).",
      "\\(\\alpha > 1\\).",
      "\\(\\alpha \\ge 2\\).",
      "\\(\\alpha > 3\\)."
    ],
    "correct": 0,
    "explanation": "Với \\(\\alpha > 0\\), rút bậc trội nhất khi \\(n\\to\\infty\\): \\(u_n \\sim \\frac{1}{n^{\\alpha - 1}}\\). So sánh với chuỗi Riemann: hội tụ \\(\\Leftrightarrow \\alpha - 1 > 1 \\Leftrightarrow \\alpha > 2\\)."
  },
  {
    "id": "C4_V06",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tham số chuỗi dương",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{\\sqrt{n}}{n^{2p} + 1}\\) hội tụ.",
    "options": [
      "\\(p > \\frac{1}{2}\\).",
      "\\(p > \\frac{3}{4}\\).",
      "\\(p > \\frac{3}{2}\\).",
      "\\(p \\ge \\frac{3}{4}\\)."
    ],
    "correct": 1,
    "explanation": "Với \\(p > 0\\), khi \\(n\\to\\infty\\) ta có \\(u_n \\sim \\frac{1}{n^{2p - 1/2}}\\). So sánh chuỗi Riemann: hội tụ \\(\\Leftrightarrow 2p - \\frac{1}{2} > 1 \\Leftrightarrow p > \\frac{3}{4}\\)."
  },
  {
    "id": "C4_V07",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tham số chuỗi dương",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để chuỗi số \\(\\sum_{n=1}^{+\\infty}\\sin\\frac{1}{n^p}\\) hội tụ.",
    "options": [
      "\\(p > 0\\).",
      "\\(p \\ge 1\\).",
      "\\(p > 1\\).",
      "\\(p > 2\\)."
    ],
    "correct": 2,
    "explanation": "Với \\(p > 0\\), khi \\(n\\to\\infty\\) ta có \\(\\frac{1}{n^p}\\to 0\\) nên \\(\\sin\\frac{1}{n^p} \\sim \\frac{1}{n^p}\\). Chuỗi Riemann hội tụ \\(\\Leftrightarrow p > 1\\)."
  },
  {
    "id": "C4_V08",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Chuỗi Bertrand",
    "question": "Tìm tất cả các giá trị thực của \\(p\\) để chuỗi số \\(\\sum_{n=2}^{+\\infty}\\frac{1}{n(\\ln n)^{p - 2}}\\) hội tụ.",
    "options": [
      "\\(p > 1\\).",
      "\\(p > 2\\).",
      "\\(p \\ge 3\\).",
      "\\(p > 3\\)."
    ],
    "correct": 3,
    "explanation": "Chuỗi Bertrand \\(\\sum\\frac{1}{n(\\ln n)^\\beta}\\) hội tụ \\(\\Leftrightarrow \\beta > 1\\). Do đó \\(p - 2 > 1 \\Leftrightarrow p > 3\\)."
  },
  {
    "id": "C4_V09",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - So sánh VCB",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\left(1 - \\cos\\frac{2}{n}\\right)\\).",
    "options": [
      "Hội tụ, vì \\(u_n \\sim \\frac{2}{n^2}\\).",
      "Phân kỳ, vì \\(u_n \\sim \\frac{2}{n^2}\\).",
      "Phân kỳ, vì \\(u_n \\sim \\frac{2}{n}\\).",
      "Hội tụ, vì \\(u_n \\sim \\frac{2}{n}\\)."
    ],
    "correct": 0,
    "explanation": "Khi \\(n\\to\\infty\\), \\(\\frac{2}{n}\\to 0\\) nên dùng VCB chuẩn: \\(1 - \\cos\\frac{2}{n} \\sim \\frac{1}{2}\\left(\\frac{2}{n}\\right)^2 = \\frac{2}{n^2}\\). Vì \\(\\alpha = 2 > 1\\) nên chuỗi hội tụ."
  },
  {
    "id": "C4_V10",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - So sánh bậc",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{\\sqrt{n} + 1}{n^2 + 3n}\\).",
    "options": [
      "Phân kỳ, vì \\(u_n \\sim \\frac{1}{n^{3/2}}\\).",
      "Hội tụ, vì \\(u_n \\sim \\frac{1}{n^{3/2}}\\).",
      "Phân kỳ, vì \\(u_n \\sim \\frac{1}{n^{1/2}}\\).",
      "Hội tụ, vì \\(u_n \\sim \\frac{1}{n^2}\\)."
    ],
    "correct": 1,
    "explanation": "Rút bậc trội nhất khi \\(n\\to\\infty\\): \\(u_n \\sim \\frac{n^{1/2}}{n^2} = \\frac{1}{n^{3/2}}\\). Vì \\(\\alpha = \\frac{3}{2} > 1\\) nên chuỗi hội tụ."
  },
  {
    "id": "C4_V11",
    "chapter": 4,
    "methodId": "c4_sum_comp",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - So sánh VCB",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\arctan\\frac{1}{\\sqrt{n}}\\).",
    "options": [
      "Hội tụ, vì \\(u_n \\sim \\frac{1}{n^{1/2}}\\).",
      "Hội tụ, vì \\(u_n \\sim \\frac{1}{n^{3/2}}\\).",
      "Phân kỳ, vì \\(u_n \\sim \\frac{1}{n^{1/2}}\\).",
      "Phân kỳ, vì \\(u_n \\sim \\frac{1}{n^{3/2}}\\)."
    ],
    "correct": 2,
    "explanation": "Khi \\(n\\to\\infty\\), \\(\\frac{1}{\\sqrt{n}}\\to 0\\) nên \\(\\arctan\\frac{1}{\\sqrt{n}} \\sim \\frac{1}{n^{1/2}}\\). Vì \\(\\alpha = \\frac{1}{2} \\le 1\\) nên chuỗi phân kỳ."
  },
  {
    "id": "C4_V12",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - D'Alembert",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{n^2}{3^n}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{1}{3}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = 0\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = 3\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{1}{3}\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng tiêu chuẩn D'Alembert: \\(L = \\lim_{n\\to\\infty}\\frac{(n+1)^2}{3^{n+1}}\\cdot\\frac{3^n}{n^2} = \\frac{1}{3} < 1 \\Rightarrow\\) chuỗi hội tụ."
  },
  {
    "id": "C4_V13",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - D'Alembert",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{n!}{5^n}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = +\\infty\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = 0\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{1}{5}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = 5\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng tiêu chuẩn D'Alembert: \\(L = \\lim_{n\\to\\infty}\\frac{(n+1)!}{5^{n+1}}\\cdot\\frac{5^n}{n!} = \\lim_{n\\to\\infty}\\frac{n+1}{5} = +\\infty > 1 \\Rightarrow\\) chuỗi phân kỳ."
  },
  {
    "id": "C4_V14",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - D'Alembert",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{2^n \\cdot n!}{n^n}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{2}{e}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{2}{e}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{e}{2}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{e}{2}\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng D'Alembert: \\(L = \\lim_{n\\to\\infty}\\frac{2^{n+1}(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{2^n n!} = \\lim_{n\\to\\infty}\\frac{2}{(1+1/n)^n} = \\frac{2}{e} < 1 \\Rightarrow\\) chuỗi hội tụ."
  },
  {
    "id": "C4_V15",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - D'Alembert",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{4^n \\cdot n!}{n^n}\\).",
    "options": [
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{4}{e}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{e}{4}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{4}{e}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = 4e\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng D'Alembert: \\(L = \\lim_{n\\to\\infty}\\frac{4}{(1+1/n)^n} = \\frac{4}{e} > 1\\) (vì \\(e \\approx 2,718 < 4\\)) \\(\\Rightarrow\\) chuỗi phân kỳ."
  },
  {
    "id": "C4_V16",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - D'Alembert",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{(2n)!}{(n!)^2 \\cdot 5^n}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{4}{5}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{2}{5}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{5}{4}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{4}{5}\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng D'Alembert: \\(L = \\lim_{n\\to\\infty}\\frac{(2n+1)(2n+2)}{(n+1)^2 \\cdot 5} = \\frac{4}{5} < 1 \\Rightarrow\\) chuỗi hội tụ."
  },
  {
    "id": "C4_V17",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - D'Alembert",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{1\\cdot 4\\cdot 7\\cdots(3n-2)}{2\\cdot 4\\cdot 6\\cdots(2n)}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{3}{2}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{2}{3}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = \\frac{3}{2}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n} = 3\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng D'Alembert: \\(L = \\lim_{n\\to\\infty}\\frac{3n+1}{2n+2} = \\frac{3}{2} > 1 \\Rightarrow\\) chuỗi phân kỳ."
  },
  {
    "id": "C4_V18",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Cauchy",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{2n + 1}{3n - 1}\\right)^n\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{2}{3}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{2}{3}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{3}{2}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{1}{3}\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(L = \\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\lim_{n\\to\\infty}\\frac{2n+1}{3n-1} = \\frac{2}{3} < 1 \\Rightarrow\\) chuỗi hội tụ."
  },
  {
    "id": "C4_V19",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Cauchy",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{4n + 1}{3n + 2}\\right)^{2n}\\).",
    "options": [
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{4}{3}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{9}{16}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{16}{9}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{4}{3}\\)."
    ],
    "correct": 2,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(L = \\lim_{n\\to\\infty}\\left(\\frac{4n+1}{3n+2}\\right)^2 = \\frac{16}{9} > 1 \\Rightarrow\\) chuỗi phân kỳ."
  },
  {
    "id": "C4_V20",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Cauchy",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{1}{4^n}\\left(1 + \\frac{1}{n}\\right)^{n^2}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e}{4}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{1}{4}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{4}{e}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e}{4}\\)."
    ],
    "correct": 3,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(L = \\lim_{n\\to\\infty}\\frac{1}{4}\\left(1+\\frac{1}{n}\\right)^n = \\frac{e}{4} < 1 \\Rightarrow\\) chuỗi hội tụ."
  },
  {
    "id": "C4_V21",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Cauchy",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\frac{1}{2^n}\\left(1 + \\frac{2}{n}\\right)^{n^2}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e^2}{2}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e}{2}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{1}{2}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = \\frac{e}{2}\\)."
    ],
    "correct": 0,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(L = \\lim_{n\\to\\infty}\\frac{1}{2}\\left(1+\\frac{2}{n}\\right)^n = \\frac{e^2}{2} > 1 \\Rightarrow\\) chuỗi phân kỳ."
  },
  {
    "id": "C4_V22",
    "chapter": 4,
    "methodId": "c4_dal_cauchy",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Cauchy",
    "question": "Xét sự hội tụ của chuỗi số \\(\\sum_{n=1}^{+\\infty}\\left(\\frac{n}{n + 2}\\right)^{n^2}\\).",
    "options": [
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = 1\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = e^{-2}\\).",
      "Hội tụ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = e^{-1}\\).",
      "Phân kỳ, với \\(\\lim_{n\\to\\infty}\\sqrt[n]{u_n} = e^{2}\\)."
    ],
    "correct": 1,
    "explanation": "Áp dụng tiêu chuẩn Cauchy: \\(L = \\lim_{n\\to\\infty}\\left(1 - \\frac{2}{n+2}\\right)^n = e^{-2} < 1 \\Rightarrow\\) chuỗi hội tụ."
  },
  {
    "id": "C4_V23",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Chuỗi đan dấu",
    "question": "Xét tính hội tụ của chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{\\sqrt{n} + 2}\\).",
    "options": [
      "Hội tụ tuyệt đối.",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 2,
    "explanation": "• Bước 1: \\(\\lim |u_n| = 0\\). • Bước 2: \\(\\sum |u_n| \\sim \\sum \\frac{1}{n^{1/2}}\\) (\\(\\alpha = \\frac{1}{2} \\le 1\\)) phân kỳ nên không hội tụ tuyệt đối. • Bước 3: \\(|u_n| = \\frac{1}{\\sqrt{n}+2}\\) giảm dần về \\(0\\) nên hội tụ theo Leibnitz. Kết luận: bán hội tụ."
  },
  {
    "id": "C4_V24",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Chuỗi đan dấu",
    "question": "Xét tính hội tụ của chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n n}{n^3 + 4}\\).",
    "options": [
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz.",
      "Hội tụ tuyệt đối."
    ],
    "correct": 3,
    "explanation": "• Bước 1: \\(\\lim |u_n| = 0\\). • Bước 2: \\(\\sum |u_n| \\sim \\sum \\frac{1}{n^2}\\) có \\(\\alpha = 2 > 1\\) nên hội tụ. Vậy chuỗi đã cho hội tụ tuyệt đối."
  },
  {
    "id": "C4_V25",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Chuỗi đan dấu",
    "question": "Xét tính hội tụ của chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}(-1)^n\\frac{2n + 1}{5n + 3}\\).",
    "options": [
      "Phân kỳ do vi phạm điều kiện cần.",
      "Bán hội tụ (hội tụ tương đối).",
      "Hội tụ tuyệt đối.",
      "Phân kỳ do không thỏa tính giảm của Leibnitz."
    ],
    "correct": 0,
    "explanation": "• Bước 1: \\(\\lim_{n\\to\\infty}|u_n| = \\lim_{n\\to\\infty}\\frac{2n+1}{5n+3} = \\frac{2}{5} \\ne 0\\). Vi phạm điều kiện cần nên chuỗi phân kỳ ngay."
  },
  {
    "id": "C4_V26",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Chuỗi đan dấu",
    "question": "Xét tính hội tụ của chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}(-1)^n\\sin\\frac{1}{n\\sqrt{n}}\\).",
    "options": [
      "Bán hội tụ (hội tụ tương đối).",
      "Hội tụ tuyệt đối.",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 1,
    "explanation": "• Bước 1: \\(\\lim |u_n| = 0\\). • Bước 2: \\(|u_n| = \\sin\\frac{1}{n^{3/2}} \\sim \\frac{1}{n^{3/2}}\\) có \\(\\alpha = \\frac{3}{2} > 1\\) nên \\(\\sum |u_n|\\) hội tụ. Vậy chuỗi hội tụ tuyệt đối."
  },
  {
    "id": "C4_V27",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Chuỗi đan dấu",
    "question": "Xét tính hội tụ của chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}(-1)^n\\ln\\left(1 + \\frac{1}{n}\\right)\\).",
    "options": [
      "Hội tụ tuyệt đối.",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 2,
    "explanation": "• Bước 1: \\(\\lim |u_n| = 0\\). • Bước 2: \\(|u_n| \\sim \\frac{1}{n}\\) nên \\(\\sum |u_n|\\) phân kỳ. • Bước 3: \\(\\ln(1+\\frac{1}{n})\\) giảm dần về \\(0\\) nên hội tụ theo Leibnitz. Vậy chuỗi bán hội tụ."
  },
  {
    "id": "C4_V28",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tham số chuỗi đan dấu",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để chuỗi \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n}{n^{2\\alpha - 1}}\\) bán hội tụ (hội tụ tương đối).",
    "options": [
      "\\(\\alpha > 1\\).",
      "\\(0 < \\alpha \\le 1\\).",
      "\\(\\frac{1}{2} \\le \\alpha < 1\\).",
      "\\(\\frac{1}{2} < \\alpha \\le 1\\)."
    ],
    "correct": 3,
    "explanation": "Theo quy trình chuẩn: chuỗi đan dấu \\(\\sum\\frac{(-1)^n}{n^p}\\) bán hội tụ \\(\\Leftrightarrow 0 < p \\le 1\\). Thay \\(p = 2\\alpha - 1\\): \\(0 < 2\\alpha - 1 \\le 1 \\Leftrightarrow \\frac{1}{2} < \\alpha \\le 1\\)."
  },
  {
    "id": "C4_V29",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tham số chuỗi đan dấu",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để chuỗi \\(\\sum_{n=1}^{+\\infty}(-1)^n\\frac{n}{n^\\alpha + 1}\\) hội tụ tuyệt đối.",
    "options": [
      "\\(\\alpha > 2\\).",
      "\\(\\alpha > 1\\).",
      "\\(1 < \\alpha \\le 2\\).",
      "\\(\\alpha \\ge 2\\)."
    ],
    "correct": 0,
    "explanation": "Xét chuỗi trị tuyệt đối \\(\\sum\\frac{n}{n^\\alpha+1}\\): khi \\(n\\to\\infty\\), \\(|u_n| \\sim \\frac{1}{n^{\\alpha - 1}}\\). Hội tụ tuyệt đối \\(\\Leftrightarrow \\alpha - 1 > 1 \\Leftrightarrow \\alpha > 2\\)."
  },
  {
    "id": "C4_V30",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Tham số chuỗi đan dấu",
    "question": "Tìm tất cả các giá trị thực của \\(\\alpha\\) để chuỗi \\(\\sum_{n=1}^{+\\infty}(-1)^n\\frac{n}{n^\\alpha + 1}\\) bán hội tụ.",
    "options": [
      "\\(\\alpha > 1\\).",
      "\\(1 < \\alpha \\le 2\\).",
      "\\(0 < \\alpha \\le 1\\).",
      "\\(1 \\le \\alpha < 2\\)."
    ],
    "correct": 1,
    "explanation": "Với \\(|u_n| \\sim \\frac{1}{n^{\\alpha-1}}\\): bán hội tụ khi \\(0 < \\alpha - 1 \\le 1 \\Leftrightarrow 1 < \\alpha \\le 2\\) (khi đó \\(|u_n|\\) giảm dần về \\(0\\) từ một chỉ số đủ lớn nhưng \\(\\sum |u_n|\\) phân kỳ)."
  },
  {
    "id": "C4_V31",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Chuỗi đan dấu",
    "question": "Xét tính hội tụ của chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}(-1)^n\\frac{n + 1}{n^2 + 3n + 5}\\).",
    "options": [
      "Hội tụ tuyệt đối.",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 2,
    "explanation": "• Bước 1: \\(\\lim |u_n| = 0\\). • Bước 2: \\(|u_n| \\sim \\frac{1}{n}\\) nên \\(\\sum |u_n|\\) phân kỳ. • Bước 3: \\(|u_n|\\) giảm dần về \\(0\\) với \\(n \\ge 2\\) nên hội tụ theo Leibnitz. Vậy chuỗi bán hội tụ."
  },
  {
    "id": "C4_V32",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Chuỗi đan dấu",
    "question": "Xét tính hội tụ của chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}(-1)^n\\frac{2^n}{n^2 + 1}\\).",
    "options": [
      "Bán hội tụ (hội tụ tương đối).",
      "Hội tụ tuyệt đối.",
      "Phân kỳ do không thỏa tính giảm của Leibnitz.",
      "Phân kỳ do vi phạm điều kiện cần."
    ],
    "correct": 3,
    "explanation": "• Bước 1: \\(\\lim_{n\\to\\infty}|u_n| = \\lim_{n\\to\\infty}\\frac{2^n}{n^2+1} = +\\infty \\ne 0\\). Vi phạm điều kiện cần nên chuỗi phân kỳ."
  },
  {
    "id": "C4_V33",
    "chapter": 4,
    "methodId": "c4_alt",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Chuỗi đan dấu",
    "question": "Xét tính hội tụ của chuỗi đan dấu \\(\\sum_{n=1}^{+\\infty}(-1)^n\\frac{\\arctan n}{n^2}\\).",
    "options": [
      "Hội tụ tuyệt đối.",
      "Bán hội tụ (hội tụ tương đối).",
      "Phân kỳ do vi phạm điều kiện cần.",
      "Phân kỳ do không thỏa tiêu chuẩn Leibnitz."
    ],
    "correct": 0,
    "explanation": "• Bước 1: \\(\\lim |u_n| = 0\\). • Bước 2: \\(|u_n| = \\frac{\\arctan n}{n^2} \\sim \\frac{\\pi}{2n^2}\\) có \\(\\alpha = 2 > 1\\) nên \\(\\sum |u_n|\\) hội tụ. Vậy chuỗi hội tụ tuyệt đối."
  },
  {
    "id": "C4_V34",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Bán kính hội tụ",
    "question": "Tìm bán kính hội tụ \\(R\\) của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{n + 1}{3^n}(x - 2)^n\\).",
    "options": [
      "\\(R = \\frac{1}{3}\\).",
      "\\(R = 3\\).",
      "\\(R = 1\\).",
      "\\(R = 9\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(X = x - 2\\), \\(a_n = \\frac{n+1}{3^n}\\). Tính \\(R = \\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty}\\frac{3(n+1)}{n+2} = 3\\)."
  },
  {
    "id": "C4_V35",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Bán kính hội tụ",
    "question": "Tìm bán kính hội tụ \\(R\\) của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{2^n}{n^2}(x + 1)^n\\).",
    "options": [
      "\\(R = 2\\).",
      "\\(R = 1\\).",
      "\\(R = \\frac{1}{2}\\).",
      "\\(R = \\frac{1}{4}\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(X = x + 1\\), \\(a_n = \\frac{2^n}{n^2}\\). Dùng \\(R = \\frac{1}{\\lim_{n\\to\\infty}\\sqrt[n]{|a_n|}} = \\frac{1}{2}\\)."
  },
  {
    "id": "C4_V36",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Bán kính hội tụ",
    "question": "Tìm bán kính hội tụ \\(R\\) của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{n!}{n^n}x^n\\).",
    "options": [
      "\\(R = 1\\).",
      "\\(R = \\frac{1}{e}\\).",
      "\\(R = +\\infty\\).",
      "\\(R = e\\)."
    ],
    "correct": 3,
    "explanation": "Với \\(a_n = \\frac{n!}{n^n}\\), tính \\(R = \\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty}\\frac{n!(n+1)^{n+1}}{n^n (n+1)!} = \\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^n = e\\)."
  },
  {
    "id": "C4_V37",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Bán kính hội tụ",
    "question": "Tìm bán kính hội tụ \\(R\\) của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{x^{2n}}{n\\cdot 4^n}\\).",
    "options": [
      "\\(R = 2\\).",
      "\\(R = 4\\).",
      "\\(R = \\frac{1}{2}\\).",
      "\\(R = \\frac{1}{4}\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(X = x^2\\), chuỗi \\(\\sum\\frac{X^n}{n\\cdot 4^n}\\) có \\(R_X = 4 \\Leftrightarrow |x^2| < 4 \\Leftrightarrow |x| < 2\\). Vậy bán kính hội tụ theo \\(x\\) là \\(R = 2\\)."
  },
  {
    "id": "C4_V38",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Bán kính hội tụ",
    "question": "Tìm bán kính hội tụ \\(R\\) của chuỗi lũy thừa \\(\\sum_{n=0}^{+\\infty}\\frac{3^n}{(2n)!}x^n\\).",
    "options": [
      "\\(R = 0\\).",
      "\\(R = +\\infty\\).",
      "\\(R = \\frac{1}{3}\\).",
      "\\(R = 3\\)."
    ],
    "correct": 1,
    "explanation": "Với \\(a_n = \\frac{3^n}{(2n)!}\\), tính \\(R = \\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty}\\frac{(2n+1)(2n+2)}{3} = +\\infty\\)."
  },
  {
    "id": "C4_V39",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Miền hội tụ",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(x - 2)^n}{n\\cdot 3^n}\\).",
    "options": [
      "\\((-1; 5)\\).",
      "\\((-1; 5]\\).",
      "\\([-1; 5)\\).",
      "\\([-1; 5]\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(X = x - 2\\), \\(R = 3 \\Rightarrow |x - 2| < 3 \\Leftrightarrow x \\in (-1; 5)\\). Thay hai biên: tại \\(x = -1\\) chuỗi là \\(\\sum\\frac{(-1)^n}{n}\\) (hội tụ theo Leibnitz); tại \\(x = 5\\) chuỗi là \\(\\sum\\frac{1}{n}\\) (phân kỳ). Vậy miền hội tụ là \\([-1; 5)\\)."
  },
  {
    "id": "C4_V40",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Miền hội tụ",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n(x + 1)^n}{\\sqrt{n}\\cdot 2^n}\\).",
    "options": [
      "\\([-3; 1]\\).",
      "\\([-3; 1)\\).",
      "\\((-3; 1)\\).",
      "\\((-3; 1]\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(X = x + 1\\), \\(R = 2 \\Rightarrow x \\in (-3; 1)\\). Thay hai biên: tại \\(x = -3\\) chuỗi là \\(\\sum\\frac{1}{\\sqrt{n}}\\) (phân kỳ); tại \\(x = 1\\) chuỗi là \\(\\sum\\frac{(-1)^n}{\\sqrt{n}}\\) (hội tụ theo Leibnitz). Vậy miền hội tụ là \\((-3; 1]\\)."
  },
  {
    "id": "C4_V41",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Miền hội tụ",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(x - 3)^n}{n^2 \\cdot 2^n}\\).",
    "options": [
      "\\([1; 5]\\).",
      "\\((1; 5)\\).",
      "\\([1; 5)\\).",
      "\\((1; 5]\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(X = x - 3\\), \\(R = 2 \\Rightarrow x \\in (1; 5)\\). Tại cả hai biên \\(x = 1\\) và \\(x = 5\\), \\(|u_n| = \\frac{1}{n^2}\\) nên chuỗi hội tụ tuyệt đối. Vậy miền hội tụ là \\([1; 5]\\)."
  },
  {
    "id": "C4_V42",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Miền hội tụ",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{n(x + 2)^n}{3^n}\\).",
    "options": [
      "\\([-5; 1]\\).",
      "\\((-5; 1)\\).",
      "\\([-5; 1)\\).",
      "\\((-5; 1]\\)."
    ],
    "correct": 1,
    "explanation": "Đặt \\(X = x + 2\\), \\(R = 3 \\Rightarrow x \\in (-5; 1)\\). Tại cả hai biên \\(x = -5\\) và \\(x = 1\\), \\(|u_n| = n \\not\\to 0\\) nên đều phân kỳ. Vậy miền hội tụ là \\((-5; 1)\\)."
  },
  {
    "id": "C4_V43",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Miền hội tụ",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(2x - 1)^n}{n}\\).",
    "options": [
      "\\((0; 1)\\).",
      "\\((0; 1]\\).",
      "\\([0; 1)\\).",
      "\\([0; 1]\\)."
    ],
    "correct": 2,
    "explanation": "Đặt \\(X = 2x - 1\\), chuỗi \\(\\sum\\frac{X^n}{n}\\) có \\(R_X = 1 \\Leftrightarrow -1 < 2x - 1 < 1 \\Leftrightarrow x \\in (0; 1)\\). Tại \\(x = 0\\) (\\(X = -1\\)): \\(\\sum\\frac{(-1)^n}{n}\\) hội tụ; tại \\(x = 1\\) (\\(X = 1\\)): \\(\\sum\\frac{1}{n}\\) phân kỳ. Vậy miền hội tụ là \\([0; 1)\\)."
  },
  {
    "id": "C4_V44",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Miền hội tụ",
    "question": "Tìm miền hội tụ của chuỗi lũy thừa \\(\\sum_{n=1}^{+\\infty}\\frac{(-1)^n (x - 1)^{2n}}{n \\cdot 9^n}\\).",
    "options": [
      "\\((-2; 4)\\).",
      "\\([-2; 4)\\).",
      "\\((-2; 4]\\).",
      "\\([-2; 4]\\)."
    ],
    "correct": 3,
    "explanation": "Đặt \\(X = (x - 1)^2 \\ge 0\\), bán kính theo \\(X\\) là \\(R_X = 9 \\Leftrightarrow |x - 1| < 3 \\Leftrightarrow x \\in (-2; 4)\\). Tại cả hai biên \\(x = -2\\) và \\(x = 4\\), ta đều có \\((x-1)^{2n} = 9^n\\) nên chuỗi trở thành \\(\\sum\\frac{(-1)^n}{n}\\) (hội tụ theo Leibnitz). Vậy miền hội tụ là \\([-2; 4]\\)."
  },
  {
    "id": "C4_V45",
    "chapter": 4,
    "methodId": "c4_power",
    "isVariant": true,
    "source": "Biến thể đề cương Ch.4 - Miền hội tụ",
    "question": "Tìm miền hội tụ của chuỗi hàm \\(\\sum_{n=1}^{+\\infty}\\frac{(x + 2)^{2n}}{(n + 1)\\cdot 4^n}\\).",
    "options": [
      "\\((-4; 0)\\).",
      "\\([-4; 0]\\).",
      "\\([-4; 0)\\).",
      "\\((-4; 0]\\)."
    ],
    "correct": 0,
    "explanation": "Đặt \\(X = (x + 2)^2\\), bán kính theo \\(X\\) là \\(R_X = 4 \\Leftrightarrow |x + 2| < 2 \\Leftrightarrow x \\in (-4; 0)\\). Tại cả hai biên \\(x = -4\\) và \\(x = 0\\), chuỗi trở thành \\(\\sum\\frac{1}{n+1}\\) (phân kỳ). Vậy miền hội tụ là \\((-4; 0)\\)."
  }
];

window.PRESET_EXAMS = [
  {
    "id": "de_1",
    "number": 1,
    "title": "Đề thi số 1",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C4_TL02",
      "C4_TL06",
      "C4_54",
      "C3_TL04",
      "C3_TL21",
      "C2_TL47",
      "C1_TL39",
      "C1_21",
      "C3_TL02",
      "C4_02",
      "C1_TL37",
      "C2_TL49",
      "C1_TL36",
      "C2_TL46",
      "C1_33",
      "C4_TL17",
      "C1_11",
      "C1_01",
      "C3_TL15",
      "C4_TL11",
      "C3_32",
      "C4_07",
      "C2_19",
      "C4_46",
      "C3_05",
      "C2_TL22",
      "C2_TL36",
      "C1_TL30",
      "C1_TL40",
      "C4_TL09",
      "C2_TL31",
      "C4_TL05",
      "C1_25",
      "C4_TL13",
      "C3_TL36",
      "C3_TL19",
      "C3_09",
      "C2_TL45",
      "C3_31",
      "C2_TL48"
    ]
  },
  {
    "id": "de_2",
    "number": 2,
    "title": "Đề thi số 2",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C3_42",
      "C2_TL09",
      "C1_TL43",
      "C2_23",
      "C1_TL14",
      "C2_04",
      "C3_29",
      "C3_50",
      "C3_TL03",
      "C1_36",
      "C2_12",
      "C2_TL24",
      "C4_12",
      "C4_TL28",
      "C3_30",
      "C3_45",
      "C1_18",
      "C1_TL31",
      "C1_02",
      "C4_TL10",
      "C4_32",
      "C2_TL06",
      "C2_20",
      "C3_07",
      "C1_TL32",
      "C2_TL11",
      "C4_TL15",
      "C1_TL06",
      "C4_23",
      "C4_37",
      "C1_03",
      "C3_15",
      "C1_07",
      "C2_TL30",
      "C4_14",
      "C4_TL14",
      "C4_22",
      "C3_TL33",
      "C3_36",
      "C4_11"
    ]
  },
  {
    "id": "de_3",
    "number": 3,
    "title": "Đề thi số 3",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C4_TL41",
      "C1_28",
      "C3_33",
      "C3_25",
      "C4_38",
      "C2_16",
      "C3_TL10",
      "C1_TL21",
      "C2_TL15",
      "C2_07",
      "C1_38",
      "C4_43",
      "C4_31",
      "C4_TL45",
      "C3_22",
      "C1_29",
      "C2_TL27",
      "C4_TL40",
      "C1_TL28",
      "C1_06",
      "C4_TL39",
      "C4_20",
      "C4_TL03",
      "C1_TL29",
      "C3_19",
      "C2_TL50",
      "C3_44",
      "C1_TL02",
      "C2_TL16",
      "C3_10",
      "C1_TL15",
      "C3_13",
      "C2_06",
      "C2_10",
      "C4_TL37",
      "C1_TL01",
      "C4_TL36",
      "C3_TL37",
      "C2_08",
      "C3_TL23"
    ]
  },
  {
    "id": "de_4",
    "number": 4,
    "title": "Đề thi số 4",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C4_48",
      "C2_15",
      "C1_TL25",
      "C2_TL13",
      "C1_TL22",
      "C3_46",
      "C2_02",
      "C1_TL10",
      "C3_TL18",
      "C1_32",
      "C3_TL28",
      "C2_TL37",
      "C1_TL17",
      "C4_19",
      "C4_TL26",
      "C4_TL29",
      "C4_TL16",
      "C4_TL31",
      "C4_TL32",
      "C1_22",
      "C2_09",
      "C3_TL14",
      "C3_TL35",
      "C3_TL17",
      "C3_04",
      "C4_TL38",
      "C4_55",
      "C2_TL01",
      "C3_TL09",
      "C1_TL07",
      "C2_TL35",
      "C3_24",
      "C4_TL30",
      "C1_TL20",
      "C2_TL04",
      "C4_51",
      "C1_TL05",
      "C1_05",
      "C2_05",
      "C3_27"
    ]
  },
  {
    "id": "de_5",
    "number": 5,
    "title": "Đề thi số 5",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C4_25",
      "C2_TL10",
      "C4_TL24",
      "C3_28",
      "C1_TL08",
      "C4_52",
      "C2_11",
      "C1_TL03",
      "C4_27",
      "C1_23",
      "C1_08",
      "C2_TL33",
      "C2_24",
      "C1_27",
      "C4_TL07",
      "C4_TL46",
      "C3_43",
      "C4_TL43",
      "C3_14",
      "C3_TL30",
      "C2_18",
      "C2_TL25",
      "C1_TL12",
      "C1_TL23",
      "C4_42",
      "C2_25",
      "C3_TL07",
      "C3_20",
      "C3_11",
      "C1_12",
      "C1_TL34",
      "C3_03",
      "C3_18",
      "C4_TL12",
      "C4_TL04",
      "C2_13",
      "C2_TL40",
      "C3_34",
      "C4_TL21",
      "C1_TL09"
    ]
  },
  {
    "id": "de_6",
    "number": 6,
    "title": "Đề thi số 6",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C1_10",
      "C2_TL26",
      "C2_TL43",
      "C3_08",
      "C4_49",
      "C4_33",
      "C3_37",
      "C1_TL04",
      "C1_14",
      "C1_TL41",
      "C2_TL21",
      "C4_24",
      "C4_56",
      "C1_34",
      "C1_24",
      "C4_17",
      "C1_26",
      "C2_TL28",
      "C3_TL11",
      "C3_TL26",
      "C4_59",
      "C3_02",
      "C3_TL05",
      "C2_TL29",
      "C3_TL01",
      "C1_13",
      "C2_22",
      "C2_26",
      "C4_05",
      "C3_41",
      "C3_TL27",
      "C4_08",
      "C2_TL03",
      "C2_TL20",
      "C4_03",
      "C1_37",
      "C1_19",
      "C3_16",
      "C4_06",
      "C4_TL18"
    ]
  },
  {
    "id": "de_7",
    "number": 7,
    "title": "Đề thi số 7",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C2_TL19",
      "C3_TL25",
      "C4_TL22",
      "C3_TL20",
      "C4_57",
      "C3_35",
      "C2_TL44",
      "C2_TL52",
      "C4_41",
      "C1_TL13",
      "C1_TL35",
      "C1_15",
      "C3_23",
      "C1_TL11",
      "C2_TL14",
      "C4_45",
      "C1_30",
      "C2_TL12",
      "C3_49",
      "C1_16",
      "C3_17",
      "C4_53",
      "C3_TL29",
      "C2_TL18",
      "C1_35",
      "C2_03",
      "C2_TL05",
      "C4_TL27",
      "C4_TL42",
      "C4_39",
      "C2_14",
      "C1_20",
      "C1_TL16",
      "C4_TL25",
      "C3_TL16",
      "C4_TL23",
      "C3_TL34",
      "C1_TL18",
      "C4_18",
      "C3_21"
    ]
  },
  {
    "id": "de_8",
    "number": 8,
    "title": "Đề thi số 8",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C4_01",
      "C4_TL20",
      "C4_21",
      "C4_61",
      "C3_TL24",
      "C4_34",
      "C4_35",
      "C1_TL42",
      "C1_TL19",
      "C2_TL02",
      "C1_TL24",
      "C4_TL35",
      "C3_TL06",
      "C1_TL38",
      "C2_TL34",
      "C1_TL27",
      "C2_TL32",
      "C2_TL08",
      "C4_TL44",
      "C3_12",
      "C2_17",
      "C1_17",
      "C3_01",
      "C3_48",
      "C3_39",
      "C2_TL07",
      "C3_26",
      "C4_50",
      "C2_TL42",
      "C2_TL41",
      "C4_15",
      "C1_TL26",
      "C3_TL32",
      "C1_31",
      "C2_TL23",
      "C1_TL33",
      "C1_04",
      "C4_09",
      "C3_06",
      "C3_47"
    ]
  },
  {
    "id": "de_9",
    "number": 9,
    "title": "Đề thi số 9",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C1_09",
      "C2_TL38",
      "C2_TL47",
      "C4_40",
      "C1_TL36",
      "C1_33",
      "C4_TL34",
      "C4_TL01",
      "C3_TL31",
      "C3_40",
      "C3_TL22",
      "C1_TL30",
      "C2_TL36",
      "C3_TL15",
      "C4_TL08",
      "C3_TL08",
      "C3_TL12",
      "C4_04",
      "C2_19",
      "C2_TL39",
      "C1_01",
      "C1_11",
      "C1_TL39",
      "C2_TL49",
      "C3_TL13",
      "C2_TL17",
      "C2_21",
      "C4_16",
      "C3_31",
      "C4_36",
      "C1_25",
      "C1_TL40",
      "C4_13",
      "C1_21",
      "C4_28",
      "C3_38",
      "C4_29",
      "C2_TL51",
      "C4_TL33",
      "C3_09"
    ]
  },
  {
    "id": "de_10",
    "number": 10,
    "title": "Đề thi số 10",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 50,
    "question_ids": [
      "C1_03",
      "C2_TL46",
      "C3_TL04",
      "C4_07",
      "C3_TL02",
      "C3_05",
      "C2_TL30",
      "C4_44",
      "C3_32",
      "C4_47",
      "C4_58",
      "C1_TL37",
      "C4_26",
      "C3_42",
      "C4_60",
      "C1_TL06",
      "C4_02",
      "C2_TL22",
      "C2_TL31",
      "C1_02",
      "C2_TL24",
      "C4_10",
      "C2_TL06",
      "C1_36",
      "C3_TL36",
      "C3_TL33",
      "C4_TL19",
      "C1_TL31",
      "C1_18",
      "C2_TL45",
      "C4_TL17",
      "C1_TL32",
      "C3_TL19",
      "C4_30",
      "C1_07",
      "C1_TL14",
      "C2_TL48",
      "C3_TL03",
      "C3_TL21",
      "C2_23"
    ]
  }
];

window.CHAPTER_EXAMS = [
  {
    "id": "ch1_de_1",
    "chapter": 1,
    "number": 1,
    "title": "Đề Chương 1 - Số 1",
    "subtitle": "Chương 1: Giới hạn & Liên tục",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C1_09",
      "C1_34",
      "C1_TL39",
      "C1_03",
      "C1_TL30",
      "C1_07",
      "C1_TL07",
      "C1_TL28",
      "C1_TL18",
      "C1_TL27",
      "C1_20",
      "C1_19",
      "C1_22",
      "C1_18",
      "C1_TL16",
      "C1_08",
      "C1_TL33",
      "C1_31",
      "C1_38",
      "C1_33"
    ]
  },
  {
    "id": "ch1_de_2",
    "chapter": 1,
    "number": 2,
    "title": "Đề Chương 1 - Số 2",
    "subtitle": "Chương 1: Giới hạn & Liên tục",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C1_37",
      "C1_14",
      "C1_TL23",
      "C1_23",
      "C1_TL04",
      "C1_TL14",
      "C1_28",
      "C1_TL34",
      "C1_35",
      "C1_21",
      "C1_TL26",
      "C1_TL24",
      "C1_27",
      "C1_TL03",
      "C1_10",
      "C1_TL02",
      "C1_TL29",
      "C1_TL25",
      "C1_12",
      "C1_TL15"
    ]
  },
  {
    "id": "ch1_de_3",
    "chapter": 1,
    "number": 3,
    "title": "Đề Chương 1 - Số 3",
    "subtitle": "Chương 1: Giới hạn & Liên tục",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C1_30",
      "C1_TL40",
      "C1_TL19",
      "C1_TL42",
      "C1_06",
      "C1_13",
      "C1_15",
      "C1_TL06",
      "C1_TL17",
      "C1_TL36",
      "C1_TL31",
      "C1_36",
      "C1_TL21",
      "C1_TL11",
      "C1_11",
      "C1_TL09",
      "C1_26",
      "C1_TL32",
      "C1_TL01",
      "C1_TL20"
    ]
  },
  {
    "id": "ch1_de_4",
    "chapter": 1,
    "number": 4,
    "title": "Đề Chương 1 - Số 4",
    "subtitle": "Chương 1: Giới hạn & Liên tục",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C1_05",
      "C1_TL05",
      "C1_02",
      "C1_01",
      "C1_32",
      "C1_TL10",
      "C1_24",
      "C1_29",
      "C1_TL37",
      "C1_TL41",
      "C1_TL08",
      "C1_04",
      "C1_TL12",
      "C1_TL35",
      "C1_25",
      "C1_17",
      "C1_16",
      "C1_TL38",
      "C1_TL22",
      "C1_TL13"
    ]
  },
  {
    "id": "ch2_de_1",
    "chapter": 2,
    "number": 1,
    "title": "Đề Chương 2 - Số 1",
    "subtitle": "Chương 2: Đạo hàm & Vi phân",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C2_05",
      "C2_TL37",
      "C2_13",
      "C2_10",
      "C2_TL18",
      "C2_24",
      "C2_TL38",
      "C2_TL10",
      "C2_TL36",
      "C2_15",
      "C2_04",
      "C2_TL44",
      "C2_TL07",
      "C2_TL26",
      "C2_TL03",
      "C2_TL35",
      "C2_09",
      "C2_TL48",
      "C2_22",
      "C2_20"
    ]
  },
  {
    "id": "ch2_de_2",
    "chapter": 2,
    "number": 2,
    "title": "Đề Chương 2 - Số 2",
    "subtitle": "Chương 2: Đạo hàm & Vi phân",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C2_TL09",
      "C2_TL21",
      "C2_12",
      "C2_TL49",
      "C2_TL17",
      "C2_TL16",
      "C2_TL24",
      "C2_25",
      "C2_TL27",
      "C2_TL41",
      "C2_TL19",
      "C2_TL47",
      "C2_TL34",
      "C2_23",
      "C2_TL13",
      "C2_TL39",
      "C2_TL04",
      "C2_TL43",
      "C2_11",
      "C2_TL06"
    ]
  },
  {
    "id": "ch2_de_3",
    "chapter": 2,
    "number": 3,
    "title": "Đề Chương 2 - Số 3",
    "subtitle": "Chương 2: Đạo hàm & Vi phân",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C2_TL51",
      "C2_18",
      "C2_TL52",
      "C2_TL23",
      "C2_TL30",
      "C2_TL31",
      "C2_06",
      "C2_TL45",
      "C2_TL14",
      "C2_TL40",
      "C2_TL33",
      "C2_14",
      "C2_TL42",
      "C2_TL12",
      "C2_TL08",
      "C2_03",
      "C2_26",
      "C2_TL01",
      "C2_02",
      "C2_17"
    ]
  },
  {
    "id": "ch2_de_4",
    "chapter": 2,
    "number": 4,
    "title": "Đề Chương 2 - Số 4",
    "subtitle": "Chương 2: Đạo hàm & Vi phân",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C2_TL08",
      "C2_TL50",
      "C2_TL25",
      "C2_16",
      "C2_TL02",
      "C2_TL20",
      "C2_21",
      "C2_TL05",
      "C2_08",
      "C2_TL29",
      "C2_TL15",
      "C2_TL41",
      "C2_TL28",
      "C2_19",
      "C2_07",
      "C2_TL11",
      "C2_11",
      "C2_TL22",
      "C2_TL32",
      "C2_TL46"
    ]
  },
  {
    "id": "ch3_de_1",
    "chapter": 3,
    "number": 1,
    "title": "Đề Chương 3 - Số 1",
    "subtitle": "Chương 3: Tích phân",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C3_TL25",
      "C3_TL23",
      "C3_TL02",
      "C3_30",
      "C3_43",
      "C3_50",
      "C3_TL03",
      "C3_02",
      "C3_TL08",
      "C3_TL09",
      "C3_40",
      "C3_TL13",
      "C3_42",
      "C3_10",
      "C3_09",
      "C3_TL21",
      "C3_22",
      "C3_29",
      "C3_TL22",
      "C3_TL26"
    ]
  },
  {
    "id": "ch3_de_2",
    "chapter": 3,
    "number": 2,
    "title": "Đề Chương 3 - Số 2",
    "subtitle": "Chương 3: Tích phân",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C3_21",
      "C3_31",
      "C3_TL24",
      "C3_11",
      "C3_TL06",
      "C3_TL11",
      "C3_TL10",
      "C3_45",
      "C3_27",
      "C3_34",
      "C3_17",
      "C3_TL15",
      "C3_12",
      "C3_16",
      "C3_TL27",
      "C3_20",
      "C3_03",
      "C3_35",
      "C3_04",
      "C3_47"
    ]
  },
  {
    "id": "ch3_de_3",
    "chapter": 3,
    "number": 3,
    "title": "Đề Chương 3 - Số 3",
    "subtitle": "Chương 3: Tích phân",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C3_05",
      "C3_48",
      "C3_19",
      "C3_TL37",
      "C3_14",
      "C3_TL19",
      "C3_TL18",
      "C3_26",
      "C3_36",
      "C3_TL30",
      "C3_TL07",
      "C3_TL05",
      "C3_25",
      "C3_08",
      "C3_49",
      "C3_28",
      "C3_46",
      "C3_23",
      "C3_TL32",
      "C3_TL01"
    ]
  },
  {
    "id": "ch3_de_4",
    "chapter": 3,
    "number": 4,
    "title": "Đề Chương 3 - Số 4",
    "subtitle": "Chương 3: Tích phân",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C3_TL04",
      "C3_TL29",
      "C3_01",
      "C3_TL31",
      "C3_TL36",
      "C3_TL16",
      "C3_15",
      "C3_TL28",
      "C3_TL33",
      "C3_TL20",
      "C3_07",
      "C3_39",
      "C3_37",
      "C3_TL14",
      "C3_TL35",
      "C3_06",
      "C3_TL17",
      "C3_TL12",
      "C3_24",
      "C3_18"
    ]
  },
  {
    "id": "ch3_de_5",
    "chapter": 3,
    "number": 5,
    "title": "Đề Chương 3 - Số 5",
    "subtitle": "Chương 3: Tích phân",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C3_38",
      "C3_TL14",
      "C3_46",
      "C3_32",
      "C3_33",
      "C3_TL22",
      "C3_44",
      "C3_13",
      "C3_24",
      "C3_41",
      "C3_TL06",
      "C3_14",
      "C3_07",
      "C3_11",
      "C3_TL18",
      "C3_TL28",
      "C3_TL19",
      "C3_TL32",
      "C3_16",
      "C3_TL34"
    ]
  },
  {
    "id": "ch4_de_1",
    "chapter": 4,
    "number": 1,
    "title": "Đề Chương 4 - Số 1",
    "subtitle": "Chương 4: Chuỗi số & Chuỗi hàm",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C4_TL30",
      "C4_05",
      "C4_TL31",
      "C4_26",
      "C4_48",
      "C4_33",
      "C4_36",
      "C4_01",
      "C4_55",
      "C4_TL27",
      "C4_TL17",
      "C4_19",
      "C4_TL29",
      "C4_TL39",
      "C4_23",
      "C4_TL07",
      "C4_14",
      "C4_40",
      "C4_24",
      "C4_TL08"
    ]
  },
  {
    "id": "ch4_de_2",
    "chapter": 4,
    "number": 2,
    "title": "Đề Chương 4 - Số 2",
    "subtitle": "Chương 4: Chuỗi số & Chuỗi hàm",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C4_TL24",
      "C4_TL21",
      "C4_TL09",
      "C4_06",
      "C4_TL25",
      "C4_54",
      "C4_03",
      "C4_TL12",
      "C4_TL20",
      "C4_32",
      "C4_61",
      "C4_09",
      "C4_20",
      "C4_53",
      "C4_TL26",
      "C4_08",
      "C4_TL32",
      "C4_56",
      "C4_60",
      "C4_17"
    ]
  },
  {
    "id": "ch4_de_3",
    "chapter": 4,
    "number": 3,
    "title": "Đề Chương 4 - Số 3",
    "subtitle": "Chương 4: Chuỗi số & Chuỗi hàm",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C4_30",
      "C4_TL02",
      "C4_59",
      "C4_TL19",
      "C4_04",
      "C4_TL04",
      "C4_41",
      "C4_43",
      "C4_TL36",
      "C4_58",
      "C4_47",
      "C4_25",
      "C4_44",
      "C4_49",
      "C4_51",
      "C4_34",
      "C4_TL33",
      "C4_38",
      "C4_02",
      "C4_28"
    ]
  },
  {
    "id": "ch4_de_4",
    "chapter": 4,
    "number": 4,
    "title": "Đề Chương 4 - Số 4",
    "subtitle": "Chương 4: Chuỗi số & Chuỗi hàm",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C4_TL22",
      "C4_16",
      "C4_TL13",
      "C4_07",
      "C4_13",
      "C4_15",
      "C4_TL11",
      "C4_22",
      "C4_TL06",
      "C4_12",
      "C4_TL03",
      "C4_42",
      "C4_50",
      "C4_11",
      "C4_18",
      "C4_31",
      "C4_TL38",
      "C4_46",
      "C4_TL41",
      "C4_TL16"
    ]
  },
  {
    "id": "ch4_de_5",
    "chapter": 4,
    "number": 5,
    "title": "Đề Chương 4 - Số 5",
    "subtitle": "Chương 4: Chuỗi số & Chuỗi hàm",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C4_27",
      "C4_45",
      "C4_TL01",
      "C4_57",
      "C4_TL10",
      "C4_TL40",
      "C4_39",
      "C4_TL45",
      "C4_TL28",
      "C4_10",
      "C4_TL37",
      "C4_TL44",
      "C4_TL18",
      "C4_37",
      "C4_52",
      "C4_TL43",
      "C4_TL34",
      "C4_TL23",
      "C4_TL35",
      "C4_TL42"
    ]
  },
  {
    "id": "ch4_de_6",
    "chapter": 4,
    "number": 6,
    "title": "Đề Chương 4 - Số 6",
    "subtitle": "Chương 4: Chuỗi số & Chuỗi hàm",
    "course_code": "BS0.101.3-1-1-26(N60)",
    "duration_minutes": 35,
    "question_ids": [
      "C4_TL15",
      "C4_21",
      "C4_TL46",
      "C4_51",
      "C4_TL05",
      "C4_49",
      "C4_44",
      "C4_15",
      "C4_TL40",
      "C4_TL23",
      "C4_35",
      "C4_13",
      "C4_29",
      "C4_33",
      "C4_TL45",
      "C4_TL14",
      "C4_TL17",
      "C4_50",
      "C4_30",
      "C4_TL02"
    ]
  }
];
