import { useEffect, useRef, useState } from 'react'
import FormField from '../shared/FormField'
import { layGioVietNam } from '../../pages/tin-dang/hooks/xuLyDangTin.js'

function ChonThoiGian({ nhan, giaTri, cacLuaChon, voHieuHoa = false, khiChon }) {
  const chiTiet = useRef(null)

  return (
    <details ref={chiTiet} className="relative min-w-0" aria-disabled={voHieuHoa}>
      <summary aria-disabled={voHieuHoa} onClick={(suKien) => { if (voHieuHoa) suKien.preventDefault() }} className={`${lopChon} flex cursor-pointer list-none items-center justify-between ${voHieuHoa ? 'cursor-not-allowed opacity-60' : ''}`}>
        <span>{giaTri || nhan}</span>
        <span aria-hidden="true" className="ml-2 text-xs">▾</span>
      </summary>
      {!voHieuHoa && <div className="absolute z-30 mt-1 max-h-40 w-full overflow-y-auto overscroll-contain rounded-xl border border-[#ceded3] bg-white p-1 shadow-lg" role="listbox" aria-label={nhan}>
        {cacLuaChon.map((luaChon) => <button key={luaChon} type="button" role="option" aria-selected={giaTri === luaChon} onClick={() => { khiChon(luaChon); chiTiet.current.open = false }} className={`w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-emerald-50 focus-visible:bg-emerald-50 focus-visible:outline-none ${giaTri === luaChon ? 'bg-emerald-100 font-semibold text-emerald-900' : 'text-[#243c30]'}`}>
          {luaChon}
        </button>)}
      </div>}
    </details>
  )
}

const lopChon = 'w-full rounded-xl border border-[#ceded3] bg-white px-3.5 py-3 text-sm text-[#243c30] outline-none focus-visible:ring-2 focus-visible:ring-emerald-700'

export default function TruongNoiDungTinDang({ duLieu, diaDiem, ngayToiDa, doiTruong, dangTaiDiaDiem = false }) {
  const lopNhap = 'w-full rounded-xl border border-[#ceded3] bg-white px-3.5 py-3 text-sm text-[#243c30] outline-none focus-visible:ring-2 focus-visible:ring-emerald-700'
  const [gioHienTai, datGioHienTai] = useState(layGioVietNam)
  const laHomNay = duLieu.ngayXayRa === ngayToiDa
  const [gio, phut] = (duLieu.gioXayRa ?? '').split(':')
  const gioSo = Number(gio)
  const gioToiDa = laHomNay ? Number(gioHienTai.slice(0, 2)) : 23
  const phutToiDa = laHomNay && gioSo === gioToiDa ? Number(gioHienTai.slice(3, 5)) : 59

  useEffect(() => {
    const capNhatGio = () => datGioHienTai(layGioVietNam())
    const boHenGio = window.setInterval(capNhatGio, 15000)
    return () => window.clearInterval(boHenGio)
  }, [])

  useEffect(() => {
    if (laHomNay && duLieu.gioXayRa && duLieu.gioXayRa > gioHienTai) {
      doiTruong({ target: { name: 'gioXayRa', value: '' } })
    }
  }, [laHomNay, duLieu.gioXayRa, gioHienTai, doiTruong])

  function doiNgay(suKien) {
    doiTruong(suKien)
    if (suKien.target.value === ngayToiDa && duLieu.gioXayRa && duLieu.gioXayRa > gioHienTai) {
      doiTruong({ target: { name: 'gioXayRa', value: '' } })
    }
  }

  function doiGioMoi(gioMoi, phutMoi = phut || '00') {
    doiTruong({ target: { name: 'gioXayRa', value: gioMoi ? `${gioMoi}:${phutMoi}` : '' } })
  }

  return (
    <>
      <FormField label="Tiêu đề *" name="tieuDe" value={duLieu.tieuDe} onChange={doiTruong} required maxLength={150} placeholder="Nhập câu trả lời tại đây" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr]">
        <FormField label={duLieu.loaiTin === 'found' ? 'Ngày nhặt được *' : 'Ngày bị mất *'} name="ngayXayRa" type="date" value={duLieu.ngayXayRa} onChange={doiNgay} max={ngayToiDa} required />
        <div className="form-field">
          <label htmlFor="gio-xay-ra-gio">Giờ</label>
          <div className="grid grid-cols-2 gap-2">
            <ChonThoiGian nhan="Giờ" giaTri={gio} cacLuaChon={Array.from({ length: gioToiDa + 1 }, (_, i) => String(i).padStart(2, '0'))} khiChon={(muc) => doiGioMoi(muc, '00')} />
            <ChonThoiGian nhan="Phút" giaTri={phut} cacLuaChon={Array.from({ length: phutToiDa + 1 }, (_, i) => String(i).padStart(2, '0'))} voHieuHoa={!gio} khiChon={(muc) => doiGioMoi(gio, muc)} />
          </div>
        </div>
        <FormField as="select" label="Khu vực" name="diaDiemId" value={duLieu.diaDiemId} onChange={doiTruong} disabled={dangTaiDiaDiem} className={lopNhap}>
          <option value="">Chọn khu vực (không bắt buộc)</option>
          {diaDiem.map((noi) => <option key={noi.id} value={noi.id}>{noi.name}</option>)}
        </FormField>
      </div>
      <FormField label="Vị trí cụ thể *" name="diaDiemChiTiet" value={duLieu.diaDiemChiTiet} onChange={doiTruong} required maxLength={255} placeholder="Nhập câu trả lời tại đây" />
      <FormField as="textarea" label="Mô tả thêm về đồ vật" name="moTa" rows={3} value={duLieu.moTa} onChange={doiTruong} maxLength={2000} placeholder="Nhập câu trả lời tại đây" className={lopNhap} />
    </>
  )
}
