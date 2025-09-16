{
    "translatorID": "e9f9d945-569c-4752-90e5-93a933478505",
    "label": "Đại biểu Nhân dân",
    "creator": "",
    "target": "^https?://daibieunhandan\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 14:27:10"
}

function detectWeb(doc, url) {
    const publishedTime = attr(doc, 'meta[name="article:published_time"]', 'content');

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
        const rawAuthorsText = text(doc, '.block-sc-author');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .replace(/- (ĐBQH|Phó Chủ tịch).*/, '')
            .split(/-|,|;/)
            .map(s => s
                .replace(/^.*:/, '')
                .trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Đại biểu Nhân dân';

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
        "url": "https://daibieunhandan.vn/nguoi-dan-hao-hung-khi-duoc-check-in-tai-nha-quoc-hoi-10385493.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Mạnh Hưng",
                        "creatorType": "author"
                    },
                    {
                        "name": "Quyết Thắng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Nhà Quốc hội",
                        "type": 1
                    }
                ],
                "title": "Người dân hào hứng khi được “Check-in” tại Nhà Quốc hội",
                "publicationTitle": "Đại biểu Nhân dân",
                "section": "Xã hội",
                "date": "2025-09-02",
                "url": "https://daibieunhandan.vn/nguoi-dan-hao-hung-khi-duoc-check-in-tai-nha-quoc-hoi-10385493.html",
                "abstractNote": "Nhân dịp kỷ niệm 80 năm Cách mạng Tháng Tám thành công và Quốc khánh 2/9 (1945 – 2025), Nhà Quốc hội và trụ sở các cơ quan của Quốc hội mở cửa đón người dân tham quan tại khu vực Quảng trường Ba Đình.",
                "language": "vi",
                "libraryCatalog": "daibieunhandan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://daibieunhandan.vn/chu-tich-nuoc-luong-cuong-len-duong-du-ky-niem-chien-thang-phatxit-va-lam-viec-o-trung-quoc-10385489.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TTXVN",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chủ tịch nước Lương Cường",
                        "type": 1
                    },
                    {
                        "tag": "Trung Quốc",
                        "type": 1
                    },
                    {
                        "tag": "kỷ niệm 80 năm chiến thắng phátxít",
                        "type": 1
                    },
                    {
                        "tag": "quan hệ Việt Nam-Trung Quốc",
                        "type": 1
                    }
                ],
                "title": "Chủ tịch nước Lương Cường lên đường dự kỷ niệm chiến thắng phátxít và làm việc ở Trung Quốc",
                "publicationTitle": "Đại biểu Nhân dân",
                "section": "Sự kiện nổi bật",
                "date": "2025-09-02",
                "url": "https://daibieunhandan.vn/chu-tich-nuoc-luong-cuong-len-duong-du-ky-niem-chien-thang-phatxit-va-lam-viec-o-trung-quoc-10385489.html",
                "abstractNote": "Chiều 2/9, Chủ tịch nước Lương Cường cùng đoàn đại biểu cấp cao Việt Nam rời Thủ đô Hà Nội lên đường tham dự Lễ kỷ niệm 80 năm chiến thắng phátxít của nhân dân thế giới và làm việc tại Trung Quốc từ ngày 2 đến 4/9 theo lời mời của Tổng Bí thư Ban Chấp hành Trung ương Đảng Cộng sản Trung Quốc, Chủ tịch nước Cộng hòa Nhân dân Trung Hoa Tập Cận Bình.",
                "language": "vi",
                "libraryCatalog": "daibieunhandan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://daibieunhandan.vn/chu-tich-quoc-hoi-tran-thanh-man-tiep-bi-thu-dai-hoi-dong-dang-chinh-tri-nuoc-nga-thong-nhat-pho-chu-tich-thu-nhat-hoi-dong-lien-bang-nga-10385477.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phạm Thúy",
                        "creatorType": "author"
                    },
                    {
                        "name": "Phạm Thắng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chủ tịch Quốc hội Trần Thanh Mẫn",
                        "type": 1
                    },
                    {
                        "tag": "Việt Nam - Liên bang Nga",
                        "type": 1
                    },
                    {
                        "tag": "80 năm Quốc khánh",
                        "type": 1
                    }
                ],
                "title": "Chủ tịch Quốc hội Trần Thanh Mẫn tiếp Bí thư Đại hội đồng Đảng Chính trị nước Nga thống nhất, Phó Chủ tịch thứ nhất Hội đồng Liên bang Nga",
                "publicationTitle": "Đại biểu Nhân dân",
                "section": "Chính trị",
                "date": "2025-09-02",
                "url": "https://daibieunhandan.vn/chu-tich-quoc-hoi-tran-thanh-man-tiep-bi-thu-dai-hoi-dong-dang-chinh-tri-nuoc-nga-thong-nhat-pho-chu-tich-thu-nhat-hoi-dong-lien-bang-nga-10385477.html",
                "abstractNote": "Chiều nay, 2/9, tại Nhà Quốc hội, Chủ tịch Quốc hội Trần Thanh Mẫn đã tiếp Bí thư Đại hội đồng Đảng Chính trị nước Nga thống nhất, Phó Chủ tịch thứ nhất Hội đồng Liên bang Nga, Quốc hội Liên bang Nga Vladimir Vladimirovich Yakushev nhân dịp dẫn đầu Đoàn đại biểu Liên bang Nga sang Việt Nam dự Lễ kỷ niệm 80 năm Cách mạng tháng Tám thành công và Quốc khánh 2/9.",
                "language": "vi",
                "libraryCatalog": "daibieunhandan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://daibieunhandan.vn/bieu-tuong-cua-dan-chu-y-chi-va-suc-manh-dai-doan-ket-toan-dan-toc-10385161.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TS. Trần Văn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Quốc hội Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "Chủ tịch Hồ Chí Minh",
                        "type": 1
                    },
                    {
                        "tag": "Hiến pháp",
                        "type": 1
                    },
                    {
                        "tag": "Đổi mới",
                        "type": 1
                    },
                    {
                        "tag": "Pháp quyền",
                        "type": 1
                    }
                ],
                "title": "Biểu tượng của dân chủ, ý chí và sức mạnh đại đoàn kết toàn dân tộc",
                "publicationTitle": "Đại biểu Nhân dân",
                "section": "Diễn đàn Quốc hội",
                "date": "2025-08-30",
                "url": "https://daibieunhandan.vn/bieu-tuong-cua-dan-chu-y-chi-va-suc-manh-dai-doan-ket-toan-dan-toc-10385161.html",
                "abstractNote": "Cuộc tổng tuyển cử đầu tiên ngày 6/1/1946 đánh dấu sự ra đời của Quốc hội Việt Nam, khẳng định thể chế dân chủ, đại đoàn kết và pháp quyền ngay từ buổi đầu kiến quốc. 80 năm qua, Quốc hội đã liên tục đổi mới trong thực hiện các chức năng lập hiến, lập pháp, giám sát và quyết định các vấn đề trọng đại của đất nước, luôn là biểu tượng của dân chủ, ý chí và sức mạnh đại đoàn kết toàn dân tộc.",
                "language": "vi",
                "libraryCatalog": "daibieunhandan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://daibieunhandan.vn/diem-tua-then-chot-tang-cuong-quyen-lam-chu-cua-nhan-dan-10385153.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lê Hồng Hạnh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "HĐND",
                        "type": 1
                    },
                    {
                        "tag": "Quyền dân chủ",
                        "type": 1
                    },
                    {
                        "tag": "Chính quyền địa phương",
                        "type": 1
                    },
                    {
                        "tag": "Mô hình 2 cấp",
                        "type": 1
                    }
                ],
                "title": "Điểm tựa then chốt tăng cường quyền làm chủ của Nhân dân",
                "publicationTitle": "Đại biểu Nhân dân",
                "section": "Diễn đàn",
                "date": "2025-08-30",
                "url": "https://daibieunhandan.vn/diem-tua-then-chot-tang-cuong-quyen-lam-chu-cua-nhan-dan-10385153.html",
                "abstractNote": "Suốt 80 năm qua, quyền dân chủ đại diện luôn là sợi chỉ đỏ xuyên suốt mọi thiết chế, trong đó HĐND giữ vị trí là cơ quan quyền lực nhà nước ở địa phương, đại diện cho ý chí, nguyện vọng và quyền làm chủ của Nhân dân. Việc vận hành mô hình chính quyền địa phương 2 cấp là một bước đi mạnh mẽ trong cải cách bộ máy, tinh gọn đầu mối, nâng cao hiệu lực, hiệu quả quản lý.",
                "language": "vi",
                "libraryCatalog": "daibieunhandan.vn"
            }
        ]
    }
]
/** END TEST CASES **/
