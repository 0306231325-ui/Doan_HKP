import { useEffect, useState } from 'react'
import { CalendarDays, ChevronDown, ClipboardList, FileText, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import api from '../../../services/api'
import HopThoai from '../../../components/shared/HopThoai'
import PhanTrang from '../../../components/shared/PhanTrang'
import { layNgayVietNam } from '../tong-quan/hooks/xuLyThongKe.js'

const nut = 'rounded-xl border border-[#dce7dd] px-4 py-2.5 text-sm font-semibold text-[#315a43] hover:bg-[#f3f8f4] focus-visible:outline-2 focus-visible:outline-emerald-700'

export default function QuanLyHoatDong() {
  const { pathname } = useLocation()
  const laYeuCau = pathname.endsWith('/yeu-cau')
  const [params, setParams] = useSearchParams()
  const [tuKhoa, setTuKhoa] = useState(params.get('tuKhoa') || '')
  const [ngay, setNgay] = useState(params.get('ngay') || '')
  const [ketQua, setKetQua] = useState(null)
  const [loi, setLoi] = useState('')
  const [dangTai, setDangTai] = useState(true)
  const [chiTiet, setChiTiet] = useState(null)
  const ngayToiThieu = layNgayVietNam(new Date())

  useEffect(() => {
    setTuKhoa(params.get('tuKhoa') || '')
    setNgay(params.get('ngay') || '')
    setDangTai(true)
    setLoi('')
    api.get(`/admin/hoat-dong/${laYeuCau ? 'yeu-cau' : 'tin-dang'}`, { params: Object.fromEntries(params) })
      .then(({ data }) => setKetQua(data.data))
      .catch(() => setLoi('Không tải được lịch sử hoạt động. Vui lòng thử lại.'))
      .finally(() => setDangTai(false))
  }, [laYeuCau, params])

  function timKiem(event) {
    event.preventDefault()
    const moi = new URLSearchParams()
    if (tuKhoa.trim()) moi.set('tuKhoa', tuKhoa.trim())
    if (ngay) moi.set('ngay', ngay)
    setParams(moi)
  }

  const hang = ketQua?.data || []
  return <div className="space-y-5">
    <div className="rounded-2xl border border-[#d6e4db] bg-white p-1.5 sm:flex" aria-label="Loại lịch sử">
      <Link to="/admin/hoat-dong/tin-dang" aria-current={!laYeuCau ? 'page' : undefined} className={`flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${!laYeuCau ? 'bg-[#005640] text-white' : 'text-[#607568] hover:bg-[#f3f8f4]'}`}><FileText size={18} aria-hidden="true" />Lịch sử tin đăng</Link>
      <Link to="/admin/hoat-dong/yeu-cau" aria-current={laYeuCau ? 'page' : undefined} className={`flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${laYeuCau ? 'bg-[#005640] text-white' : 'text-[#607568] hover:bg-[#f3f8f4]'}`}><ClipboardList size={18} aria-hidden="true" />Lịch sử yêu cầu</Link>
    </div>
    <section className="rounded-2xl border border-[#d6e4db] bg-white p-4 sm:p-5">
      <form role="search" onSubmit={timKiem} className="flex flex-col gap-3 sm:flex-row">
        <label className="relative block min-w-0 flex-1"><span className="sr-only">Tìm theo mã, tiêu đề, nội dung hoặc người thực hiện</span><Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718276]" aria-hidden="true" /><input value={tuKhoa} onChange={(e) => setTuKhoa(e.target.value)} placeholder="Tìm mã, tiêu đề, nội dung, người thực hiện…" className="w-full rounded-xl border border-[#dce7dd] py-3 pl-10 pr-3 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100" /></label>
        <button className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"><Search size={16} aria-hidden="true" />Tìm kiếm</button>
      </form>
      <details className="group mt-4 border-t border-[#e4ece7] pt-3">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg py-1 text-sm font-semibold text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 [&::-webkit-details-marker]:hidden"><span className="inline-flex items-center gap-2"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Bộ lọc</span><ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
        <div className="mt-4 flex flex-col gap-3 border-t border-[#edf2ee] pt-4 sm:flex-row sm:items-end">
          <label className="block flex-1 text-xs font-semibold text-[#526c5b]">Ngày hoạt động<span className="relative mt-2 block"><CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718276]" aria-hidden="true" /><input type="date" max={ngayToiThieu} value={ngay} onChange={(e) => setNgay(e.target.value)} className="w-full rounded-xl border border-[#dce7dd] py-2.5 pl-10 pr-3 text-sm font-normal text-[#315a43] outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100" /></span></label>
          <button type="button" className={`${nut} inline-flex items-center justify-center gap-2`} onClick={() => { setTuKhoa(''); setNgay(''); setParams({}) }}><RotateCcw size={15} aria-hidden="true" />Xóa bộ lọc</button>
        </div>
      </details>
    </section>
    <div className="overflow-hidden rounded-2xl border border-[#e1eae4] bg-white">
      {loi ? <p role="alert" className="p-8 text-center text-sm text-rose-700">{loi}</p> : dangTai ? <p role="status" className="p-8 text-center text-sm text-[#607568]">Đang tải lịch sử…</p> : <>
        <div className="overflow-x-auto"><table className="w-full min-w-[760px] table-fixed text-left text-sm"><caption className="sr-only">Lịch sử thay đổi {laYeuCau ? 'yêu cầu' : 'tin đăng'}</caption><colgroup><col className="w-[18%]" /><col className="w-[22%]" /><col className="w-[22%]" /><col className="w-[20%]" /><col className="w-[18%]" /></colgroup><thead className="border-y border-[#e1eae4] bg-[#f8fbf9] text-xs text-[#687d70]"><tr>{[laYeuCau ? 'Mã yêu cầu' : 'Mã tin đăng', 'Thao tác', 'Người thực hiện', 'Thời gian', 'Chi tiết'].map(x => <th key={x} scope="col" className="px-4 py-3.5">{x}</th>)}</tr></thead><tbody className="divide-y divide-[#e8efea]">{hang.map(row => <tr key={row.id} className="h-[4.25rem] hover:bg-[#f8fbf9]"><td className="px-4 py-3 font-semibold text-emerald-900">{row.maDoiTuong}</td><td className="px-4 py-3 text-xs font-medium text-[#315a43]">{row.hanhDong}</td><td className="px-4 py-3 text-xs text-[#526c5b]">{row.nguoiThucHien}</td><td className="whitespace-nowrap px-4 py-3 text-xs text-[#526c5b]">{row.thoiGian || '—'}</td><td className="px-4 py-3"><button type="button" onClick={() => setChiTiet(row)} className="rounded-lg border border-[#cbded2] px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-emerald-700">Xem chi tiết</button></td></tr>)}</tbody></table></div>
        {!hang.length && <p className="px-5 py-12 text-center text-sm text-[#718276]">Không có lịch sử phù hợp với tìm kiếm và ngày đã chọn.</p>}
        {ketQua && <div className="px-4 sm:px-5"><PhanTrang trangHienTai={ketQua.current_page} tongTrang={ketQua.last_page} tongTin={ketQua.total} tuViTri={ketQua.from} denViTri={ketQua.to} chuyenTrang={(page) => { const n = new URLSearchParams(params); n.set('page', page); setParams(n) }} donVi="lịch sử" nhanDieuHuong="Phân trang lịch sử hoạt động" hienThongKe={false} /></div>}
      </>}
    </div>
    {chiTiet && <HopThoai rong tieuDe="Chi tiết hoạt động" khiDong={() => setChiTiet(null)}><div className="space-y-5 p-5 sm:p-6">
      <div className="rounded-xl bg-[#f5f8f6] p-4"><p className="text-xs text-[#718276]">{laYeuCau ? 'Mã yêu cầu' : 'Mã tin đăng'}</p><p className="mt-1 font-bold text-emerald-900">{chiTiet.maDoiTuong}</p><p className="mt-1 text-sm text-[#526c5b]">{chiTiet.tieuDe}</p>{chiTiet.nguoiTao && <p className="mt-2 text-xs text-[#718276]">Người gửi yêu cầu: {chiTiet.nguoiTao}</p>}</div>
      <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-[#e1eae4] p-4"><p className="text-xs text-[#718276]">Hành động đã ghi nhận</p><p className="mt-1 font-semibold text-[#315a43]">{chiTiet.hanhDong}</p></div><div className="rounded-xl border border-[#e1eae4] p-4"><p className="text-xs text-[#718276]">Người thực hiện · Thời gian</p><p className="mt-1 font-semibold text-[#315a43]">{chiTiet.nguoiThucHien}</p><p className="mt-1 text-xs text-[#607568]">{chiTiet.thoiGian}</p></div></div>
      <div className="rounded-xl border border-[#e1eae4] p-4"><p className="text-xs text-[#718276]">Thay đổi trạng thái</p><p className="mt-1 font-semibold text-[#315a43]">{chiTiet.trangThaiCu || '—'} <span aria-hidden="true">→</span> {chiTiet.trangThaiMoi || '—'}</p></div>
      <div className="rounded-xl border border-[#e1eae4] p-4"><p className="text-xs text-[#718276]">Nội dung chi tiết</p><p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[#526c5b]">{chiTiet.noiDung || 'Không có nội dung bổ sung.'}</p></div>
      <div className="flex justify-end border-t border-[#edf2ee] pt-4"><button type="button" className={nut} onClick={() => setChiTiet(null)}>Đóng</button></div>
    </div></HopThoai>}
  </div>
}
