{
    "translatorID": "ddde1182-7536-4c62-ac99-f292d0422e55",
    "label": "Nông nghiệp và Môi trường",
    "creator": "",
    "target": "^https?://nongnghiepmoitruong\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-04 04:30:45"
}

function detectWeb(doc, url) {
    if (url.endsWith('.html')) {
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
        const rawAuthorsText = attr(doc, 'meta[property="dable:author"]', 'content');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Nông nghiệp và Môi trường';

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
        "url": "https://nongnghiepmoitruong.vn/video/nuoi-ga-dac-san-chan-tha-ban-tu-nhien-tren-trien-doi-xanh-tv771196.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Thành",
                        "creatorType": "author"
                    },
                    {
                        "name": "Quỳnh Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Nuôi gà",
                        "type": 1
                    },
                    {
                        "tag": "đặc sản",
                        "type": 1
                    },
                    {
                        "tag": "gà Tiên Yên",
                        "type": 1
                    },
                    {
                        "tag": "nuôi gà Tiên Yên",
                        "type": 1
                    },
                    {
                        "tag": "tỉnh Quảng Ninh",
                        "type": 1
                    },
                    {
                        "tag": "thịt gà tiên yên",
                        "type": 1
                    }
                ],
                "title": "Nuôi gà đặc sản chăn thả bán tự nhiên trên triền đồi xanh",
                "section": "News",
                "date": "2025-09-04",
                "abstractNote": "Người nuôi gà ở Điền Xá (Quảng Ninh) không chạy theo số lượng, mà chú trọng phương thức chăn thả bán tự nhiên. Gà được tự do vận động, tìm thức ăn, chính cách nuôi gà đặc sản này giúp thịt chắc, ngọt và có hương vị đặc trưng.",
                "url": "https://nongnghiepmoitruong.vn/video/nuoi-ga-dac-san-chan-tha-ban-tu-nhien-tren-trien-doi-xanh-tv771196.html",
                "language": "vi",
                "libraryCatalog": "nongnghiepmoitruong.vn",
                "publicationTitle": "Nông nghiệp và Môi trường"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nongnghiepmoitruong.vn/radio/thoi-tiet-nong-vu-ngay-04-09-2025-nang-thu-ruc-ro-o-mien-bac-d771210.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tú Thành",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Thời tiết nông vụ",
                        "type": 1
                    },
                    {
                        "tag": "mua thu",
                        "type": 1
                    },
                    {
                        "tag": "nắng thu",
                        "type": 1
                    },
                    {
                        "tag": "dự báo thời tiết",
                        "type": 1
                    },
                    {
                        "tag": "thông tin thời tiết",
                        "type": 1
                    }
                ],
                "title": "Thời tiết nông vụ ngày 04/09/2025: Nắng thu rực rỡ ở miền Bắc",
                "section": "News",
                "date": "2025-09-04",
                "url": "https://nongnghiepmoitruong.vn/radio/thoi-tiet-nong-vu-ngay-04-09-2025-nang-thu-ruc-ro-o-mien-bac-d771210.html",
                "abstractNote": "Tây Bắc Bộ và Đông Bắc Bộ ngày nắng, có nơi có nắng nóng, nhiệt độ cao nhất từ 32 – 35 độ C; chiều tối và đêm có mưa rào và dông rải rác.",
                "language": "vi",
                "libraryCatalog": "nongnghiepmoitruong.vn",
                "publicationTitle": "Nông nghiệp và Môi trường",
                "shortTitle": "Thời tiết nông vụ ngày 04/09/2025"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nongnghiepmoitruong.vn/loi-cam-on-cua-ban-chi-dao-trung-uong-ky-niem-cac-ngay-le-lon-sau-dai-le-2-9-d771183.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "PV",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Quốc khánh 2/9",
                        "type": 1
                    },
                    {
                        "tag": "Cách mạng Tháng Tám",
                        "type": 1
                    }
                ],
                "title": "Lời cảm ơn của Ban Chỉ đạo Trung ương kỷ niệm các ngày lễ lớn",
                "section": "News",
                "date": "2025-09-03",
                "url": "https://nongnghiepmoitruong.vn/loi-cam-on-cua-ban-chi-dao-trung-uong-ky-niem-cac-ngay-le-lon-sau-dai-le-2-9-d771183.html",
                "abstractNote": "Ban Chỉ đạo Trung ương kỷ niệm các ngày lễ lớn và sự kiện lịch sử quan trọng của đất nước (2023-2025) gửi lời tri ân sâu sắc sau thành công rực rỡ của đại lễ 2/9.",
                "language": "vi",
                "libraryCatalog": "nongnghiepmoitruong.vn",
                "publicationTitle": "Nông nghiệp và Môi trường"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nongnghiepmoitruong.vn/tri-thuc-nong-dan/mua-nhan-tao-giac-mo-con-xa-khong-phai-phep-mau-tu-nuoc-nga-d771165.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tô Văn Trường",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "mưa nhân tạo",
                        "type": 1
                    },
                    {
                        "tag": "máy bay đuổi mây",
                        "type": 1
                    },
                    {
                        "tag": "đuổi mây gọi mưa",
                        "type": 1
                    },
                    {
                        "tag": "khoa học",
                        "type": 1
                    },
                    {
                        "tag": "tô văn trường",
                        "type": 1
                    },
                    {
                        "tag": "tin tức",
                        "type": 1
                    },
                    {
                        "tag": "mưa",
                        "type": 1
                    },
                    {
                        "tag": "nắng",
                        "type": 1
                    },
                    {
                        "tag": "Nga",
                        "type": 1
                    },
                    {
                        "tag": "Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "Ấn Độ",
                        "type": 1
                    },
                    {
                        "tag": "công nghệ",
                        "type": 1
                    },
                    {
                        "tag": "nông nghiệp",
                        "type": 1
                    },
                    {
                        "tag": "tạo mưa",
                        "type": 1
                    },
                    {
                        "tag": "môi trường",
                        "type": 1
                    },
                    {
                        "tag": "khí hậu",
                        "type": 1
                    },
                    {
                        "tag": "thời tiết",
                        "type": 1
                    },
                    {
                        "tag": "biến đổi khí hậu",
                        "type": 1
                    },
                    {
                        "tag": "hôm nay",
                        "type": 1
                    },
                    {
                        "tag": "mới nhất",
                        "type": 1
                    },
                    {
                        "tag": "2025",
                        "type": 1
                    }
                ],
                "title": "Mưa nhân tạo: Giấc mơ còn xa, không phải phép màu từ nước Nga",
                "section": "News",
                "date": "2025-09-03",
                "url": "https://nongnghiepmoitruong.vn/tri-thuc-nong-dan/mua-nhan-tao-giac-mo-con-xa-khong-phai-phep-mau-tu-nuoc-nga-d771165.html",
                "abstractNote": "Mưa nhân tạo, dù hấp dẫn đến đâu, cũng chỉ là một giấc mơ còn xa. Thay vì chạy theo ảo tưởng 'đuổi mây gọi mưa', điều Việt Nam cần lúc này là những giải pháp quản lý tài nguyên, ứng phó biến đổi khí hậu và xây dựng lòng tin xã hội bằng hành động thiết thực.",
                "language": "vi",
                "libraryCatalog": "nongnghiepmoitruong.vn",
                "publicationTitle": "Nông nghiệp và Môi trường",
                "shortTitle": "Mưa nhân tạo"
            }
        ]
    }
]
/** END TEST CASES **/
