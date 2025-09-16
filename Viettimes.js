{
    "translatorID": "18fd6c34-3f8f-4850-8414-e30e78d88fca",
    "label": "Viettimes",
    "creator": "",
    "target": "^https?://viettimes\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-11 15:47:10"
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

        item.publicationTitle = 'Viettimes';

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
        "url": "https://viettimes.vn/hacker-tan-cong-trung-tam-thong-tin-tin-dung-quoc-gia-post189406.html?utm_source=web_vt&utm_medium=home_noibat_vt&utm_campaign=noibat",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Bình An",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "CIC",
                        "type": 1
                    },
                    {
                        "tag": "VNCERT",
                        "type": 1
                    },
                    {
                        "tag": "Sự cố an ninh mạng",
                        "type": 1
                    },
                    {
                        "tag": "an toàn thông tin",
                        "type": 1
                    },
                    {
                        "tag": "tấn công mạng",
                        "type": 1
                    },
                    {
                        "tag": "Tội phạm mạng",
                        "type": 1
                    }
                ],
                "title": "Hacker tấn công Trung tâm Thông tin tín dụng quốc gia",
                "publicationTitle": "Viettimes",
                "section": "Kinh tế - Dữ liệu,Kinh Doanh",
                "date": "2025-09-11",
                "url": "https://viettimes.vn/post-189406.html",
                "abstractNote": "Trung tâm Ứng cứu khẩn cấp không gian mạng Việt Nam (VNCERT) vừa phát hành thông báo về vụ lộ dữ liệu cá nhân liên quan Trung tâm Thông tin tín dụng quốc gia (CIC).",
                "language": "vi",
                "libraryCatalog": "viettimes.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://viettimes.vn/nuoc-arab-duy-nhat-ma-israel-va-phuong-tay-khong-the-nem-bom-dieu-gi-giup-algeria-an-toan-post189398.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Huyền Chi",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Algeria",
                        "type": 1
                    },
                    {
                        "tag": "Phòng không",
                        "type": 1
                    },
                    {
                        "tag": "Israel",
                        "type": 1
                    },
                    {
                        "tag": "S-400",
                        "type": 1
                    }
                ],
                "title": "Nước Arab duy nhất mà Israel và phương Tây không thể ném bom: Điều gì giúp Algeria an toàn?",
                "publicationTitle": "Viettimes",
                "section": "Toàn cảnh,Thế giới",
                "date": "2025-09-11",
                "url": "https://viettimes.vn/post-189398.html",
                "abstractNote": "Sau vụ Israel lần đầu tấn công Qatar, câu hỏi đặt ra: quốc gia nào ở Trung Đông đủ khả năng đối phó? Ngoại trừ Algeria với hệ thống S-400, HQ-9 và Su-35 tối tân, phần lớn các nước Arab đều lệ thuộc vào vũ khí phương Tây bị hạn chế.",
                "language": "vi",
                "libraryCatalog": "viettimes.vn",
                "shortTitle": "Nước Arab duy nhất mà Israel và phương Tây không thể ném bom"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://viettimes.vn/trang-dem-cho-xem-duyet-binh-nhung-khuc-ca-vong-tay-gan-ket-dong-bao-post189109.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Quỳnh An",
                        "creatorType": "author"
                    },
                    {
                        "name": "Bảo Trâm",
                        "creatorType": "author"
                    },
                    {
                        "name": "Lê Mai",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Trắng đêm chờ xem duyệt binh",
                        "type": 1
                    },
                    {
                        "tag": "A80",
                        "type": 1
                    },
                    {
                        "tag": "diễu binh",
                        "type": 1
                    },
                    {
                        "tag": "Hà Nội",
                        "type": 1
                    },
                    {
                        "tag": "duyệt binh",
                        "type": 1
                    }
                ],
                "title": "Trắng đêm chờ xem duyệt binh: Những khúc ca, vòng tay gắn kết đồng bào",
                "publicationTitle": "Viettimes",
                "section": "Xã hội,Multimedia,Thời sự - Xã Hội ,Ảnh",
                "date": "2025-09-01",
                "url": "https://viettimes.vn/post-189109.html",
                "abstractNote": "Có mặt tại các tuyến phố trung tâm Hà Nội từ rất sớm, hàng nghìn người đang cùng nhau làm nên một đêm trắng tràn đầy tình yêu Tổ quốc và niềm tự hào dân tộc.",
                "language": "vi",
                "libraryCatalog": "viettimes.vn",
                "shortTitle": "Trắng đêm chờ xem duyệt binh"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://viettimes.vn/tuan-nguyen-nha-bao-chon-di-vao-vung-toi-de-tim-anh-sang-su-that-post186692.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lệ Chi",
                        "creatorType": "author"
                    },
                    {
                        "name": "Xuân Lực",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Nhà báo Tuấn Nguyễn",
                        "type": 1
                    },
                    {
                        "tag": "Báo điều tra",
                        "type": 1
                    },
                    {
                        "tag": "Phóng sự điều tra",
                        "type": 1
                    }
                ],
                "title": "Tuấn Nguyễn: Nhà báo chọn đi vào vùng tối để tìm ánh sáng sự thật",
                "publicationTitle": "Viettimes",
                "section": "Truyền thông số,Emagazine,Multimedia,Thời sự - Xã Hội",
                "date": "2025-06-21",
                "url": "https://viettimes.vn/post-186692.html",
                "abstractNote": "\"Không ít lần chúng tôi len lỏi giữa rừng thiêng nước độc, ẩn mình trong bóng tối, có lúc phải tháo chạy vội vã để tránh bị phát hiện... Những khoảnh khắc nghẹt thở ấy minh chứng cho tinh thần dấn thân của người làm báo\", nhà báo Tuấn Nguyễn kể.",
                "language": "vi",
                "libraryCatalog": "viettimes.vn",
                "shortTitle": "Tuấn Nguyễn"
            }
        ]
    }
]
/** END TEST CASES **/
