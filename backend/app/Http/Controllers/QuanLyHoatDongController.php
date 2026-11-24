<?php

namespace App\Http\Controllers;

use App\Models\LichSuTinDang;
use App\Models\LichSuYeuCau;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class QuanLyHoatDongController extends Controller
{
    public function tinDang(Request $request)
    {
        return $this->timKiem($request, LichSuTinDang::query()
            ->with(['tinDang' => fn ($q) => $q->withTrashed(), 'nguoiThucHien']));
    }

    public function yeuCau(Request $request)
    {
        return $this->timKiem($request, LichSuYeuCau::query()
            ->with(['yeuCauNhanDo.tinDang' => fn ($q) => $q->withTrashed(), 'yeuCauNhanDo.nguoiYeuCau', 'nguoiThucHien']));
    }

    private function timKiem(Request $request, $query)
    {
        $loc = $request->validate([
            'tuKhoa' => 'nullable|string|max:200',
            'ngay' => ['nullable', 'date_format:Y-m-d', 'before_or_equal:'.now('Asia/Ho_Chi_Minh')->toDateString()],
            'page' => 'nullable|integer|min:1',
        ]);
        if (! empty($loc['ngay'])) {
            $query->whereDate('created_at', $loc['ngay']);
        }
        $tuKhoa = trim($loc['tuKhoa'] ?? '');
        if ($tuKhoa !== '') {
            $pattern = '%'.str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $tuKhoa).'%';
            $query->where(function ($q) use ($pattern, $tuKhoa) {
                $q->whereRaw("hanh_dong LIKE ? ESCAPE '!'", [$pattern])
                    ->orWhereRaw("noi_dung LIKE ? ESCAPE '!'", [$pattern])
                    ->orWhereHas('nguoiThucHien', fn ($u) => $u->whereRaw("ho_ten LIKE ? ESCAPE '!'", [$pattern]));
                if (ctype_digit($tuKhoa)) {
                    $q->orWhere('id', (int) $tuKhoa);
                }
                if (method_exists($q->getModel(), 'tinDang')) {
                    $q->orWhereHas('tinDang', fn ($tin) => $tin->withTrashed()->where('tieu_de', 'like', $pattern));
                } else {
                    $q->orWhereHas('yeuCauNhanDo', fn ($yc) => $yc->whereHas('tinDang', fn ($tin) => $tin->withTrashed()->where('tieu_de', 'like', $pattern))->orWhereHas('nguoiYeuCau', fn ($u) => $u->where('ho_ten', 'like', $pattern)));
                }
            });
        }

        return response()->json(['data' => $query->latest('id')->paginate(6)->through(function ($row) {
            $yc = $row instanceof LichSuYeuCau ? $row->yeuCauNhanDo : null;
            $tin = $yc?->tinDang ?? ($row instanceof LichSuTinDang ? $row->tinDang : null);
            return [
                'id' => $row->id,
                'doiTuongId' => $yc?->id ?? $tin?->id,
                'maDoiTuong' => $yc ? 'YC-'.str_pad((string) $yc->id, 4, '0', STR_PAD_LEFT) : ($tin?->maTin() ?? '—'),
                'tieuDe' => $tin?->tieu_de ?? 'Tin đăng không còn tồn tại',
                'nguoiTao' => $yc?->nguoiYeuCau?->ho_ten,
                'hanhDong' => $row->hanh_dong,
                'trangThaiCu' => $row->trang_thai_cu,
                'trangThaiMoi' => $row->trang_thai_moi,
                'noiDung' => $row->noi_dung,
                'nguoiThucHien' => $row->nguoiThucHien?->ho_ten ?? 'Hệ thống / tài khoản không còn hoạt động',
                'thoiGian' => $row->created_at?->format('Y-m-d H:i'),
            ];
        })])->header('Cache-Control', 'private, no-store');
    }
}
