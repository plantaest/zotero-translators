{
    "translatorID": "edfa175c-defc-4ff4-a819-5f3e55cf181b",
    "label": "Dân trí",
    "creator": "",
    "target": "^https?://dantri\\.com\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 14:00:16"
}

function detectWeb(doc, url) {
    if (url.endsWith('.htm')) {
        return 'newspaperArticle';
    }

    return false;
}

function doWeb(doc, url) {
    const translator = Zotero.loadTranslator('web');

    // Embedded Metadata
    translator.setTranslator('951c027d-74ac-47d4-a107-9c3069ab7b48');
    translator.setDocument(doc);

    translator.setHandler('itemDone', (obj, item) => {
        item.itemType = detectWeb(doc, url);

        item.creators = [];
        const rawAuthorsText = text(doc, '.author-name')
            || text(doc, 'a[href*="/tac-gia/"]');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/,|và/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Dân trí';

        item.complete();
    });

    translator.getTranslatorObject((trans) => {
        trans.doWeb(doc, url);
    });
}

/** BEGIN TEST CASES **/
var testCases = [
    {
        "type": "web",
        "url": "https://dantri.com.vn/xa-hoi/ha-noi-phan-luong-lai-cau-vinh-tuy-sau-vu-chay-lon-duoi-gam-cau-20250903171715256.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Bạch Huy Thanh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "cầu Vĩnh Tuy",
                        "type": 1
                    },
                    {
                        "tag": "Vĩnh Tuy",
                        "type": 1
                    },
                    {
                        "tag": "gầm cầu",
                        "type": 1
                    },
                    {
                        "tag": "cháy gầm cầu",
                        "type": 1
                    }
                ],
                "title": "Hà Nội phân luồng lại cầu Vĩnh Tuy sau vụ cháy lớn dưới gầm cầu",
                "publicationTitle": "Dân trí",
                "url": "https://dantri.com.vn/xa-hoi/ha-noi-phan-luong-lai-cau-vinh-tuy-sau-vu-chay-lon-duoi-gam-cau-20250903171715256.htm",
                "abstractNote": "(Dân trí) - Hà Nội cấm các xe có tải trọng trên 18 tấn (trừ xe buýt) lưu thông qua nhánh ramp CV1C (đường dẫn từ cầu xuống) hướng cầu Vĩnh Tuy rẽ phải đi Nguyễn Khoái sau vụ cháy ở gầm cầu thiêu rụi 500 xe máy.",
                "date": "2025-09-03",
                "language": "vi",
                "libraryCatalog": "dantri.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dantri.com.vn/du-lich/ket-thuc-4-ngay-nghi-le-mot-tinh-o-mien-tay-thu-511-ty-dong-tu-du-lich-20250903112922519.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hoàng Duật",
                        "creatorType": "author"
                    },
                    {
                        "name": "Bảo Kỳ",
                        "creatorType": "author"
                    },
                    {
                        "name": "Nhật Linh Đan",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "ĐBSCL",
                        "type": 1
                    },
                    {
                        "tag": "tỉnh An Giang",
                        "type": 1
                    },
                    {
                        "tag": "Cần Thơ",
                        "type": 1
                    },
                    {
                        "tag": "đặc khu phú quốc",
                        "type": 1
                    }
                ],
                "title": "Kết thúc 4 ngày nghỉ lễ, một tỉnh ở Miền Tây thu 511 tỷ đồng từ du lịch",
                "publicationTitle": "Dân trí",
                "url": "https://dantri.com.vn/du-lich/ket-thuc-4-ngay-nghi-le-mot-tinh-o-mien-tay-thu-511-ty-dong-tu-du-lich-20250903112922519.htm",
                "abstractNote": "(Dân trí) - Trong 4 ngày nghỉ lễ Quốc khánh, An Giang dẫn đầu doanh thu về du lịch tại ĐBSCL với 511 tỷ đồng; Cần Thơ xếp ở vị trí thứ 2 thu hơn 318 tỷ đồng; kế đến ngành du lịch Cà Mau thu hơn 126 tỷ đồng.",
                "date": "2025-09-03",
                "language": "vi",
                "libraryCatalog": "dantri.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dantri.com.vn/noi-vu/bai-hoc-to-chuc-va-hoat-dong-chinh-quyen-dia-phuong-sau-40-nam-doi-moi-20250829145826402.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Vy",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "đổi mới tổ chức chính quyền địa phương",
                        "type": 1
                    },
                    {
                        "tag": "phân cấp phân quyền chính quyền địa phương",
                        "type": 1
                    },
                    {
                        "tag": "40 năm đổi mới",
                        "type": 1
                    }
                ],
                "title": "Bài học tổ chức và hoạt động chính quyền địa phương sau 40 năm đổi mới",
                "publicationTitle": "Dân trí",
                "url": "https://dantri.com.vn/noi-vu/bai-hoc-to-chuc-va-hoat-dong-chinh-quyen-dia-phuong-sau-40-nam-doi-moi-20250829145826402.htm",
                "abstractNote": "(Dân trí) - Sau 40 năm thực hiện công cuộc đổi mới, việc tổ chức và hoạt động của chính quyền địa phương của Việt Nam không chỉ đạt được những thành tựu to lớn mà còn tích lũy được nhiều bài học kinh nghiệm.",
                "date": "2025-09-01",
                "language": "vi",
                "libraryCatalog": "dantri.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dantri.com.vn/tam-diem/chay-dua-voi-nhung-ky-thi-tu-lop-1-20250903153210108.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lương Vân Lam",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "học sinh lớp 1",
                        "type": 1
                    },
                    {
                        "tag": "các cuộc thi",
                        "type": 1
                    },
                    {
                        "tag": "hệ thống luyện thi",
                        "type": 1
                    },
                    {
                        "tag": "kinh nghiệm luyện đề",
                        "type": 1
                    }
                ],
                "title": "Chạy đua với những kỳ thi từ lớp 1",
                "publicationTitle": "Dân trí",
                "url": "https://dantri.com.vn/tam-diem/chay-dua-voi-nhung-ky-thi-tu-lop-1-20250903153210108.htm",
                "abstractNote": "(Dân trí) - Tôi tin rằng đam mê thật sự không nảy mầm trong phòng thi, mà trong những trải nghiệm sống động, tự nhiên và khơi gợi tò mò.",
                "date": "2025-09-03",
                "language": "vi",
                "libraryCatalog": "dantri.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dantri.com.vn/xa-hoi/khoanh-khac-chia-tay-day-xuc-dong-cua-cac-chien-si-tro-ve-sau-nhiem-vu-a80-20250903145849685.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Mạnh Quân",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "nhiệm vụ A80",
                        "type": 1
                    },
                    {
                        "tag": "ga Hà Nội",
                        "type": 1
                    },
                    {
                        "tag": "quân khu 5",
                        "type": 1
                    },
                    {
                        "tag": "quân đoàn 34",
                        "type": 1
                    },
                    {
                        "tag": "Quốc khánh 2/9",
                        "type": 1
                    }
                ],
                "title": "Khoảnh khắc chia tay đầy xúc động của các chiến sĩ trở về sau nhiệm vụ A80",
                "publicationTitle": "Dân trí",
                "url": "https://dantri.com.vn/xa-hoi/khoanh-khac-chia-tay-day-xuc-dong-cua-cac-chien-si-tro-ve-sau-nhiem-vu-a80-20250903145849685.htm",
                "abstractNote": "(Dân trí) - Ga Hà Nội trở thành nơi của những cảm xúc vỡ òa khi tiễn các chiến sĩ trở về sau nhiệm vụ A80. Những cái bắt tay, cái ôm thật chặt tạo nên bầu không khí xúc động nhưng cũng tràn ngập niềm tự hào.",
                "date": "2025-09-03",
                "language": "vi",
                "libraryCatalog": "dantri.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dantri.com.vn/giai-tri/ngoai-hinh-gay-go-thieu-suc-song-cua-nu-than-dao-keo-xu-han-20250903110958818.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Mi Vân",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Park Min Young",
                        "type": 1
                    },
                    {
                        "tag": "Confidence Man KR",
                        "type": 1
                    },
                    {
                        "tag": "nữ thần dao kéo xứ Hàn",
                        "type": 1
                    }
                ],
                "title": "Ngoại hình gầy gò, thiếu sức sống của “nữ thần dao kéo xứ Hàn”",
                "publicationTitle": "Dân trí",
                "url": "https://dantri.com.vn/giai-tri/ngoai-hinh-gay-go-thieu-suc-song-cua-nu-than-dao-keo-xu-han-20250903110958818.htm",
                "abstractNote": "(Dân trí) - Nữ diễn viên Hàn Quốc Park Min Young gây chú ý khi xuất hiện với ngoại hình gầy gò tại sự kiện ra mắt phim gần đây. Nhiều năm qua, cô được ngợi ca là nữ thần dao kéo thẩm mỹ xứ Hàn.",
                "date": "2025-09-03",
                "language": "vi",
                "libraryCatalog": "dantri.com.vn"
            }
        ]
    }
]
/** END TEST CASES **/
