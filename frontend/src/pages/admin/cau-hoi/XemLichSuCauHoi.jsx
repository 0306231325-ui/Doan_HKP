import HopThoai from '../../../components/shared/HopThoai'
import LichSuCauHoi from './LichSuCauHoi'

export default function XemLichSuCauHoi({ lichSuCauHoiChon, dongLichSu }) {
  return (
    <HopThoai tieuDe="Lịch sử câu hỏi" khiDong={dongLichSu}>
      <div className="p-5 sm:p-6">
        <LichSuCauHoi lichSu={lichSuCauHoiChon.lichSu || []} />
      </div>
      <div className="flex justify-end border-t border-[#e1eae4] px-5 py-4 sm:px-6"><button type="button" onClick={dongLichSu} className="rounded-xl border border-[#ceded3] px-4 py-2.5 text-sm font-semibold text-[#526c5b] hover:bg-emerald-50">Đóng</button></div>
    </HopThoai>
  )
}
