import { useState } from 'react'
import PhanTrang from '../../../components/shared/PhanTrang'

export default function LichSuCauHoi({ lichSu }) {
  const [trang, datTrang] = useState(1)
  const soMucMoiTrang = 5
  const soTrang = Math.max(1, Math.ceil(lichSu.length / soMucMoiTrang))
  const batDau = (trang - 1) * soMucMoiTrang
  const cacMucHienThi = [...lichSu].sort((a, b) => b.phienBan - a.phienBan).slice(batDau, batDau + soMucMoiTrang)

  return (
    <section aria-label="Lịch sử chỉnh sửa câu hỏi">
      <h3 className="text-base font-semibold text-emerald-900">Lịch sử chỉnh sửa · {lichSu.length} phiên bản</h3>
      <ol className="mt-3 max-h-[48vh] divide-y divide-[#e1eae4] overflow-y-auto border-y border-[#e1eae4] px-1">
        {cacMucHienThi.map((muc, viTri) => <li key={muc.id} className="py-4">
          <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold text-emerald-800">Bản {muc.phienBan}{trang === 1 && viTri === 0 ? ' · Mới nhất' : ''}</p><p className="text-xs text-[#718276]">{muc.thoiGian || 'Chưa có thời gian'}</p></div>
          <p className="mt-2 break-words text-sm leading-6 text-[#243c30]">{muc.nhanDangTin}</p>
          <p className="mt-1 text-xs text-[#607568]">{muc.dangHoatDong ? 'Đang hoạt động' : 'Đã ẩn'}</p>
        </li>)}
      </ol>
      {soTrang > 1 && <div className="px-4 sm:px-5"><PhanTrang trangHienTai={trang} tongTrang={soTrang} tongTin={lichSu.length} tuViTri={batDau + 1} denViTri={Math.min(batDau + soMucMoiTrang, lichSu.length)} chuyenTrang={datTrang} donVi="phiên bản" nhanDieuHuong="Phân trang lịch sử câu hỏi" hienThongKe={false} /></div>}
    </section>
  )
}
