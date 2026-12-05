<?php

namespace Database\Seeders;

use App\Models\CauHoi;
use App\Models\DanhMucDoVat;
use App\Models\LichSuCauHoi;
use App\Services\CauTraLoiTinDang;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class CauHoiTinMauSeeder extends Seeder
{
    public function run(CauTraLoiTinDang $traLoi): void
    {
        if (! app()->environment(['local', 'testing'])) {
            throw new RuntimeException('Chỉ seed câu hỏi tin mẫu ở môi trường local hoặc testing.');
        }

        $boCauHoi = [
            'Đồ điện tử' => [
                [['Thiết bị thuộc hãng nào?', 'Đồ vật có xuất xứ theo hãng gì ?', 'Thiết bị thuộc hãng ASUS.'],
                    'Thiết bị thuộc hãng nào?'],
                [['Bốn ký tự cuối của số sê-ri là gì?', 'đồ vật mất có số lượng là ?', 'Bốn ký tự cuối của số sê-ri là 8K2M.'],
                    'Bốn ký tự cuối của số sê-ri là gì?'],
                [['Thân thiết bị có màu gì?', 'đồ vật mất màu sắc ra sao ?', 'Thân thiết bị màu đen.'],
                    'Thân thiết bị có màu gì?'],
                [['Vết trầy trên thiết bị nằm ở đâu?', 'có mất vết xước', 'Vết trầy nhỏ nằm ở góc trái nắp máy.'],
                    'Vết trầy trên thiết bị nằm ở đâu?'],
                [['Thiết bị có phụ kiện nào đi kèm?', 'đồ dùng có ốp màu gì', 'Thiết bị đi kèm sạc ASUS.'],
                    'Thiết bị có phụ kiện nào đi kèm?'],
            ],
            'Đồ dùng học tập' => [
                [['Vết xước trên đồ dùng nằm ở đâu?', 'Nắp trượt của máy tính có dấu hiệu nhận biết gì?', 'Vết xước chéo nằm ở góc dưới nắp máy.'],
                    'Vết xước trên đồ dùng nằm ở đâu?'],
                [['Tem trên đồ dùng có màu gì?', 'Có bao nhiêu tem dán ở mặt sau máy tính?', 'Tem tròn màu trắng nằm ở góc trên bên phải mặt lưng.'],
                    'Tem trên đồ dùng có màu gì?'],
            ],
            'Giấy tờ' => [
                [['Thẻ được đựng trong loại bao nào?', 'Thẻ được để trong loại bao đựng nào?', 'Thẻ được đựng trong bao nhựa trong có viền xanh.'],
                    'Thẻ được đựng trong loại bao nào?'],
                [['Bao đựng thẻ bị gập ở vị trí nào?', 'Bao đựng thẻ có dấu hiệu nhận biết gì ở góc?', 'Bao bị gập ở góc trên bên phải.'],
                    'Bao đựng thẻ bị gập ở vị trí nào?'],
            ],
            'Chìa khóa và vé xe' => [
                [['Thẻ vé xe có màu gì?', 'Thẻ vé xe màu xanh.'],
                    'Thẻ vé xe có màu gì?'],
                [['Dấu mực trên thẻ vé xe nằm ở đâu?', 'Có một chấm mực đen ở mặt sau thẻ.'],
                    'Dấu mực trên thẻ vé xe nằm ở đâu?'],
            ],
            'Ví và túi xách' => [
                [['Lớp lót bên trong ví có màu gì?', 'Lớp lót bên trong ví màu gì?', 'Lớp lót bên trong ví màu nâu.'],
                    'Lớp lót bên trong ví có màu gì?'],
                [['Trong ngăn có khóa kéo có vật gì?', 'Ví có bao nhiêu ngăn nhỏ để thẻ?', 'Có một biên lai gấp đôi trong ngăn có khóa kéo.'],
                    'Trong ngăn có khóa kéo có vật gì?'],
            ],
            'Khác' => [
                [['Đồ vật được làm từ chất liệu gì?', 'Món đồ được làm từ chất liệu nhựa.'],
                    'Đồ vật được làm từ chất liệu gì?'],
                [['Phần bị hỏng nằm ở đâu?', 'Phần bị hỏng nằm ở góc dưới bên trái.'],
                    'Phần bị hỏng nằm ở đâu?'],
            ],
        ];
        $loiKhaiMau = [
            'Đồ điện tử' => ['mau-tra-cuu-laptop-asus', [
                'ASUS.',
                '8K2M.',
                'Màu đen.',
                'Góc trái nắp máy.',
                'Sạc ASUS.',
            ]],
            'Đồ dùng học tập' => ['mau-tra-cuu-may-tinh-flexio', ['Góc dưới nắp máy.', 'Màu trắng.']],
            'Giấy tờ' => ['mau-tra-cuu-the-can-cuoc', ['Bao nhựa trong có viền xanh.', 'Góc trên bên phải.']],
            'Chìa khóa và vé xe' => ['mau-tra-cuu-the-ve-xe', [
                'Màu xanh.',
                'Mặt sau thẻ.',
            ]],
            'Ví và túi xách' => ['mau-tra-cuu-vi-da-den', ['Màu nâu.', 'Một biên lai gấp đôi.']],
        ];

        DB::transaction(function () use ($boCauHoi, $loiKhaiMau, $traLoi) {
            $danhMuc = DanhMucDoVat::whereIn('ten_danh_muc', array_keys($boCauHoi))->where('trang_thai', true)
                ->orderBy('id')->lockForUpdate()->get();

            foreach ($danhMuc as $muc) {
                $ten = $muc->ten_danh_muc;
                $cauHienCo = $muc->cauHoi()->orderBy('id')->lockForUpdate()->get();
                $tongCau = $cauHienCo->count();
                $theoNoiDung = $cauHienCo->keyBy('noi_dung');
                $cacBan = [];
                foreach ($boCauHoi[$ten] as $thuTu => [$cacNhanCu, $noiDung]) {
                    $cau = $theoNoiDung->get($noiDung)
                        ?? collect($cacNhanCu)->map(fn ($nhan) => $theoNoiDung->get($nhan))->first(fn ($cu) => $cu !== null);
                    if (! $cau) {
                        if ($tongCau >= CauHoi::GIOI_HAN_MOI_DANH_MUC) {
                            continue;
                        }
                        $cau = new CauHoi;
                        $tongCau++;
                    }
                    $cacBan[$thuTu] = $this->luuCauHoi($cau, $muc, $noiDung, $thuTu + 1);
                }

                if (! isset($loiKhaiMau[$ten])) {
                    continue;
                }
                [$slug, $dapAn] = $loiKhaiMau[$ten];
                $tin = $muc->tinDang()->where('slug', $slug)->lockForUpdate()->first();
                if (! $tin || $tin->yeuCauNhanDo()->exists()) {
                    continue;
                }
                foreach ($cacBan as $thuTu => $ban) {
                    $giaTri = $traLoi->giaTri($traLoi->cauHoi($ban, (string) $ban->cau_hoi_id), $dapAn[$thuTu], 'giaTri');
                    $tin->loiKhai()->updateOrCreate(['cau_hoi_id' => $ban->cau_hoi_id], [
                        'cau_hoi_phien_ban_id' => $ban->id,
                        'gia_tri_text' => $giaTri['gia_tri_text'] ?? null,
                    ]);
                }
            }
        }, 3);
    }

    private function luuCauHoi(CauHoi $cau, DanhMucDoVat $muc, string $noiDung, int $thuTu): LichSuCauHoi
    {
        $cau->fill([
            'danh_muc_id' => $muc->id, 'noi_dung' => $noiDung,
            'thu_tu' => $thuTu, 'trang_thai' => true,
        ]);
        $doiNoiDung = $cau->isDirty(['noi_dung', 'thu_tu']);
        $cau->save();
        $ban = $cau->lichSu()->reorder('phien_ban', 'desc')->first();

        if ($ban && ! $doiNoiDung) {
            return $ban;
        }

        return $cau->lichSu()->create([
            'phien_ban' => ($ban?->phien_ban ?? 0) + 1, 'du_lieu' => $cau->attributesToArray(),
        ]);
    }
}
