{
    "translatorID": "2eeba5bd-72a8-42d5-a096-a7618c7d442b",
    "label": "Tri thức (Znews)",
    "creator": "",
    "target": "^https?://(lifestyle\\.)?znews\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 12:31:34"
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
        const rawAuthorsText = text(doc, '.author');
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

        item.publicationTitle = 'Tri thức (Znews)';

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
        "url": "https://lifestyle.znews.vn/truy-to-chu-tich-asanzo-pham-van-tam-ve-toi-buon-lau-va-tron-thue-post1582140.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tổng hợp",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chủ tịch Asanzo",
                        "type": 1
                    },
                    {
                        "tag": "Phạm Văn Tam",
                        "type": 1
                    },
                    {
                        "tag": "Công ty Trần Thoàn",
                        "type": 1
                    },
                    {
                        "tag": "Công ty Việt Tài",
                        "type": 1
                    }
                ],
                "title": "Truy tố Chủ tịch Asanzo Phạm Văn Tam về tội buôn lậu và trốn thuế",
                "publicationTitle": "Tri thức (Znews)",
                "date": "2025-09-03",
                "url": "https://znews.vn/znews-post1582140.html",
                "abstractNote": "VKSND TP.HCM đã ban hành cáo trạng truy tố ông Phạm Văn Tam (Chủ tịch hội đồng quản trị Công ty Asanzo) về 2 tội \"buôn lậu\" và \"trốn thuế\".",
                "language": "vi",
                "libraryCatalog": "lifestyle.znews.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://lifestyle.znews.vn/cap-doi-hang-xom-tai-a80-quen-nhau-tu-5-tuoi-post1582258.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Linh Vũ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tình yêu",
                        "type": 1
                    },
                    {
                        "tag": "chiến sĩ",
                        "type": 1
                    },
                    {
                        "tag": "A80",
                        "type": 1
                    },
                    {
                        "tag": "2/9",
                        "type": 1
                    },
                    {
                        "tag": "Quốc khánh",
                        "type": 1
                    },
                    {
                        "tag": "tình yêu chiến sĩ",
                        "type": 1
                    }
                ],
                "title": "Cặp đôi 'hàng xóm' tại A80, quen nhau từ 5 tuổi",
                "publicationTitle": "Tri thức (Znews)",
                "date": "2025-09-03",
                "url": "https://znews.vn/znews-post1582258.html",
                "abstractNote": "Chiến sĩ Công Bằng và bạn gái Khánh Huyền có 6 năm yêu, vốn quen biết từ nhỏ do sống đối diện nhà nhau. Khánh Huyền thể hiện niềm tự hào khi nhìn thấy bạn trai diễu binh dịp 2/9.",
                "language": "vi",
                "libraryCatalog": "lifestyle.znews.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://lifestyle.znews.vn/chong-cam-dao-tan-cong-vo-roi-den-cong-an-dau-thu-o-tphcm-post1582139.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Phố Bình Quới A",
                        "type": 1
                    },
                    {
                        "tag": "Trần Thị A.",
                        "type": 1
                    },
                    {
                        "tag": "Công an Thuận Giao",
                        "type": 1
                    },
                    {
                        "tag": "8h sáng",
                        "type": 1
                    },
                    {
                        "tag": "Thuận Giao",
                        "type": 1
                    }
                ],
                "title": "Chồng cầm dao tấn công vợ rồi đến Công an đầu thú ở TP.HCM",
                "publicationTitle": "Tri thức (Znews)",
                "date": "2025-09-03",
                "url": "https://znews.vn/znews-post1582139.html",
                "abstractNote": "Ngày 3/9, Công an phường Thuận Giao (TP.HCM) phối hợp với các đơn vị nghiệp vụ Công an TP.HCM điều tra làm rõ vụ việc người chồng tên Lê Văn L. (SN 1998) dùng dao tấn công vợ, khiến nạn nhân bị thương nặng.",
                "language": "vi",
                "libraryCatalog": "lifestyle.znews.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://lifestyle.znews.vn/trung-uy-quy-cau-hon-ban-gai-ngay-khi-vua-xong-nhiem-vu-a80-post1582201.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đào Phương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "chiến sĩ cầu hôn",
                        "type": 1
                    },
                    {
                        "tag": "A80",
                        "type": 1
                    },
                    {
                        "tag": "cầu hôn",
                        "type": 1
                    }
                ],
                "title": "Trung úy quỳ cầu hôn bạn gái ngay khi vừa xong nhiệm vụ A80",
                "publicationTitle": "Tri thức (Znews)",
                "date": "2025-09-03",
                "url": "https://znews.vn/znews-post1582201.html",
                "abstractNote": "Từ miền Nam ra Hà Nội tham gia diễu binh A80, Trung úy Trần Văn Nhanh đã chọn thời khắc lịch sử của đất nước để cầu hôn bạn gái yêu 3 năm, để ngày vui của mình hòa chung với niềm vui dân tộc.",
                "language": "vi",
                "libraryCatalog": "lifestyle.znews.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://znews.vn/lich-su-dan-toc-viet-luon-gan-voi-tho-ca-post1581276.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thúy Hạnh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "bài thơ Đất Nước",
                        "type": 1
                    },
                    {
                        "tag": "Văn nghệ Quân đội",
                        "type": 1
                    },
                    {
                        "tag": "Hội Nhà văn",
                        "type": 1
                    }
                ],
                "title": "Lịch sử dân tộc Việt luôn gắn với thơ ca",
                "publicationTitle": "Tri thức (Znews)",
                "date": "2025-09-01",
                "url": "https://znews.vn/znews-post1581276.html",
                "abstractNote": "Nhà thơ Nguyễn Bình Phương, Tổng biên tập Tạp chí Văn nghệ Quân đội, cho rằng thơ ca đã đi cùng người Việt từ buổi đầu dựng nước, tới những ngày bảo vệ, kiến thiết đất nước.",
                "language": "vi",
                "libraryCatalog": "znews.vn"
            }
        ]
    }
]
/** END TEST CASES **/
