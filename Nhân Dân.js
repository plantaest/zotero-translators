{
    "translatorID": "74f452ba-7726-4d6b-9b81-2d22285b7ae8",
    "label": "Nhân Dân",
    "creator": "",
    "target": "^https?://nhandan\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 12:42:10"
}

function detectWeb(doc, url) {
    const contentType = attr(doc, 'meta[property="og:type"]', 'content');

    if (contentType === 'article') {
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
        const authorExceptions = ['PV'];
        const rawAuthorsText = text(doc, '.article__author > .name');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const author = authorExceptions.includes(rawAuthor)
                ? rawAuthor
                : ZU.capitalizeTitle(rawAuthor, true);
            const creator = {
                lastName: author,
                creatorType: 'author',
            };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.language = 'vi';

        item.publicationTitle = 'Nhân Dân';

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
        "url": "https://nhandan.vn/tet-doc-lap-am-ap-noi-dia-dau-to-quoc-post905499.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Khánh Toàn",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hải Chung",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "quà tết độc lập",
                        "type": 1
                    },
                    {
                        "tag": "Tuyên Quang",
                        "type": 1
                    },
                    {
                        "tag": "Hà Giang",
                        "type": 1
                    },
                    {
                        "tag": "nhân dân",
                        "type": 1
                    },
                    {
                        "tag": "vui mừng",
                        "type": 1
                    },
                    {
                        "tag": "biết ơn",
                        "type": 1
                    }
                ],
                "title": "Tết Độc lập ấm áp nơi địa đầu Tổ quốc",
                "publicationTitle": "Nhân Dân",
                "section": "Chính trị,Trung du và miền núi Bắc Bộ,Xã hội,Tin chung",
                "date": "2025-09-02",
                "url": "https://nhandan.vn/tet-doc-lap-am-ap-noi-dia-dau-to-quoc-post905499.html",
                "abstractNote": "Tại các xã biên giới của tỉnh Tuyên Quang, Tết Độc lập năm nay ấm áp hơn khi mỗi người dân được nhận quà Tết do Đảng và Nhà nước trao tặng. Những phần quà là sự động viên, là động lực để bà con gắn bó, yên tâm sinh sống, lao động, sản xuất trên vùng đất biên cương cực bắc của Tổ quốc.",
                "language": "vi",
                "libraryCatalog": "nhandan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nhandan.vn/viet-nam-da-trien-khai-chuong-trinh-cai-cach-toan-dien-mang-tinh-cach-mang-that-su-post905475.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Xuân Hưng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Quốc khánh",
                        "type": 1
                    },
                    {
                        "tag": "Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "Liên bang Nga",
                        "type": 1
                    },
                    {
                        "tag": "phát triển bền vững",
                        "type": 1
                    },
                    {
                        "tag": "tin gọn bộ máy",
                        "type": 1
                    }
                ],
                "title": "Việt Nam đã triển khai chương trình cải cách toàn diện, mang tính cách mạng thật sự",
                "publicationTitle": "Nhân Dân",
                "section": "Châu Âu,Thế giới",
                "date": "2025-09-02",
                "url": "https://nhandan.vn/viet-nam-da-trien-khai-chuong-trinh-cai-cach-toan-dien-mang-tinh-cach-mang-that-su-post905475.html",
                "abstractNote": "Nhân dịp kỷ niệm 80 năm Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam, trên số mới nhất Báo \"Sự thật\" của Đảng Cộng sản Liên bang Nga xuất bản ngày 2/9, tác giả Peter Tsvetov, chuyên gia về Việt Nam đã có bài viết đánh giá những thay đổi tích cực mang tính cách mạng về chính trị, kinh tế, xã hội của Việt Nam.",
                "language": "vi",
                "libraryCatalog": "nhandan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nhandan.vn/tong-bi-thu-to-lam-hoi-kien-tong-bi-thu-chu-tich-nuoc-lao-thongloun-sisoulith-post905474.html",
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
                        "tag": "quan hệ song phương",
                        "type": 1
                    },
                    {
                        "tag": "Chặng đường hợp tác Việt-Lào",
                        "type": 1
                    },
                    {
                        "tag": "Tổng Bí thư",
                        "type": 1
                    }
                ],
                "title": "Tổng Bí thư Tô Lâm hội kiến Tổng Bí thư, Chủ tịch nước Lào Thongloun Sisoulith",
                "publicationTitle": "Nhân Dân",
                "section": "Chính trị",
                "date": "2025-09-02",
                "url": "https://nhandan.vn/tong-bi-thu-to-lam-hoi-kien-tong-bi-thu-chu-tich-nuoc-lao-thongloun-sisoulith-post905474.html",
                "abstractNote": "Sáng 2/9, tại Trụ sở Trung ương Đảng, Tổng Bí thư Tô Lâm đã hội kiến Tổng Bí thư, Chủ tịch nước Lào Thongloun Sisoulith nhân dịp sang Việt Nam dự Lễ kỷ niệm 80 năm Cách mạng Tháng Tám và Quốc khánh 2/9 (2/9/1945-2/9/2025).",
                "language": "vi",
                "libraryCatalog": "nhandan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nhandan.vn/nguoi-tre-dien-trang-phuc-mang-mau-co-sac-ao-no-nuc-huong-ve-trien-lam-95-nam-co-dang-soi-duong-post905515.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phóng Viên",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Triển lãm Cờ Đảng",
                        "type": 1
                    },
                    {
                        "tag": "Yêu nước",
                        "type": 1
                    },
                    {
                        "tag": "Giới trẻ Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "Lịch sử đất nước",
                        "type": 1
                    }
                ],
                "title": "Người trẻ diện trang phục mang màu cờ sắc áo, nô nức hướng về Triển lãm “95 năm Cờ Đảng soi đường”",
                "publicationTitle": "Nhân Dân",
                "section": "Xã hội",
                "date": "2025-09-02",
                "url": "https://nhandan.vn/nguoi-tre-dien-trang-phuc-mang-mau-co-sac-ao-no-nuc-huong-ve-trien-lam-95-nam-co-dang-soi-duong-post905515.html",
                "abstractNote": "Triển lãm “95 năm Cờ Đảng soi đường” là một trong những điểm nhấn đặc sắc nằm trong khuôn khổ Triển lãm Thành tựu đất nước “80 năm hành trình Độc lập-Tự do-Hạnh phúc”. Với cách kể chuyện hấp dẫn, triển lãm đón hàng chục nghìn lượt tham quan mỗi ngày, tạo nên bầu không khí đông vui, náo nhiệt hiếm thấy ở một sự kiện chính luận.",
                "language": "vi",
                "libraryCatalog": "nhandan.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://nhandan.vn/tuyen-bo-chung-viet-nam-cuba-post905511.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Việt Nam-Cuba",
                        "type": 1
                    },
                    {
                        "tag": "Tuyên bố chung",
                        "type": 1
                    },
                    {
                        "tag": "Hợp tác Việt Nam-Cuba",
                        "type": 1
                    }
                ],
                "title": "Tuyên bố chung Việt Nam-Cuba",
                "publicationTitle": "Nhân Dân",
                "section": "Chính trị",
                "date": "2025-09-02",
                "url": "https://nhandan.vn/tuyen-bo-chung-viet-nam-cuba-post905511.html",
                "abstractNote": "Nhân dịp Bí thư Thứ nhất, Chủ tịch nước Cuba Miguel Diaz-Canel Bermudez và Phu nhân thăm cấp Nhà nước đến Việt Nam, dự Lễ kỷ niệm 80 năm Cách mạng Tháng Tám thành công và Quốc khánh 2/9 từ ngày 31/8 đến ngày 2/9/2025, lãnh đạo hai nước đã ra Tuyên bố chung.",
                "language": "vi",
                "libraryCatalog": "nhandan.vn"
            }
        ]
    }
]
/** END TEST CASES **/
