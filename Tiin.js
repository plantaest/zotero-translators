{
    "translatorID": "55ff6852-bee1-4e5a-b71b-4f8179897848",
    "label": "Tiin",
    "creator": "",
    "target": "^https?://tiin\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-09 08:49:36"
}

function detectWeb(doc, url) {
    const publishedTime = attr(doc, 'meta[property="article:published_time"]', 'content');

    if (publishedTime) {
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
        const rawAuthorsText = text(doc, '#author');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh|\/.+$/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.title = text(doc, '.detail-title');

        item.date = ZU.strToISO(item.date);

        item.language = 'vi';

        item.publicationTitle = 'Tiin';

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
        "url": "https://tiin.vn/chuyen-muc/24/cong-an-can-tho-bat-doi-tuong-tron-trai-cai-tao-sau-38-nam.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hà Giang",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hoàng Nghĩa",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Công an Cần Thơ bắt đối tượng trốn trại cải tạo sau 38 năm",
                "publicationTitle": "Tiin",
                "section": "24H",
                "date": "2025-09-09",
                "url": "https://tiin.vn/chuyen-muc/24/cong-an-can-tho-bat-doi-tuong-tron-trai-cai-tao-sau-38-nam.html",
                "abstractNote": "Sau 38 năm lẩn trốn, thay tên đổi họ, di chuyển qua nhiều địa phương để tránh sự truy bắt, đối tượng Sơn Hiệp, kẻ trốn khỏi Trại cải tạo Kênh 5 năm 1987 đã bị lực lượng Công an Cần Thơ phối hợp bắt giữ.",
                "language": "vi",
                "libraryCatalog": "tiin.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tiin.vn/chuyen-muc/dep/hinh-anh-3-chang-quan-nhan-gay-sot-o-a80-chung-khung-hinh.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Trầm Phương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Kỷ niệm 80 năm Quốc khánh 2/9",
                        "type": 1
                    },
                    {
                        "tag": "Lễ Quốc khánh 2/9",
                        "type": 1
                    },
                    {
                        "tag": "A80",
                        "type": 1
                    }
                ],
                "title": "Hình ảnh 3 chàng quân nhân gây sốt ở A80 chung khung hình",
                "publicationTitle": "Tiin",
                "section": "Đẹp",
                "date": "2025-09-09",
                "url": "https://tiin.vn/chuyen-muc/dep/hinh-anh-3-chang-quan-nhan-gay-sot-o-a80-chung-khung-hinh.html",
                "abstractNote": "3 chàng quân nhân nổi tiếng ở A80 Long Trần - Nguyễn Hữu Cường - Đào Văn Bình mới đây khiến fan thích thú khi cùng chụp chung một khung hình.",
                "language": "vi",
                "libraryCatalog": "tiin.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tiin.vn/chuyen-muc/sao/jsol-va-lyhan-khau-chien-cuc-cang-netizen-khong-ngung-hong-hot-man-doi-chat.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "PV",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "JSOL và LyHan khẩu chiến cực căng, netizen không ngừng 'hóng hớt' màn đối chất",
                "publicationTitle": "Tiin",
                "section": "Sao",
                "date": "2025-09-08",
                "url": "https://tiin.vn/chuyen-muc/sao/jsol-va-lyhan-khau-chien-cuc-cang-netizen-khong-ngung-hong-hot-man-doi-chat.html",
                "abstractNote": "Mới đây, LyHan bất ngờ bị réo tên trong status của bạn thân Dương Domic kèm lời xin lỗi. Đồng thời xuất hiện “người thứ ba”, liệu mối quan hệ này có biến?",
                "language": "vi",
                "libraryCatalog": "tiin.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tiin.vn/chuyen-muc/sao/hot-face-sao-viet-h-hen-nie-khoe-mai-toc-den-dai-ong-muot-trong-thai-ky.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ngọc Mai",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Hot face sao Việt: H'Hen Niê khoe mái tóc đen dài, óng mượt trong thai kỳ",
                "publicationTitle": "Tiin",
                "section": "Sao",
                "date": "2025-09-09",
                "url": "https://tiin.vn/chuyen-muc/sao/hot-face-sao-viet-h-hen-nie-khoe-mai-toc-den-dai-ong-muot-trong-thai-ky.html",
                "abstractNote": "H'Hen Niê khoe mái tóc đen dài, óng mượt trong thai kỳ. Khánh Vân dạo chơi Đà Lạt cùng ông xã.",
                "language": "vi",
                "libraryCatalog": "tiin.vn",
                "shortTitle": "Hot face sao Việt"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tiin.vn/chuyen-muc/nghiem/tu-vi-tuan-moi-8-14-9-3-con-giap-thang-tien-tai-van-no-ro.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tâm Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Tử vi tuần mới (8 - 14/9): 3 con giáp thăng tiến, tài vận nở rộ",
                "publicationTitle": "Tiin",
                "section": "Nghiệm",
                "date": "2025-09-06",
                "url": "https://tiin.vn/chuyen-muc/nghiem/tu-vi-tuan-moi-8-14-9-3-con-giap-thang-tien-tai-van-no-ro.html",
                "abstractNote": "Trong tuần mới, 3 con giáp có thể gặp nhiều niềm vui bất ngờ, mở ra cơ hội phát triển nghề nghiệp, tài vận bùng nổ.",
                "language": "vi",
                "libraryCatalog": "tiin.vn",
                "shortTitle": "Tử vi tuần mới (8 - 14/9)"
            }
        ]
    }
]
/** END TEST CASES **/
