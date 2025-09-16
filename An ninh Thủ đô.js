{
    "translatorID": "e002f1e2-2884-4995-93d7-39802e153cf7",
    "label": "An ninh Thủ đô",
    "creator": "",
    "target": "^https?://(www.)?anninhthudo\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-06-29 06:10:21"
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
        const rawAuthors = rawAuthorsText.split(/[;,-]/);
        for (const rawAuthor of rawAuthors) {
            const cleanedRawAuthor = rawAuthor.trim()
                .replace(/\(.*?\)/g, '');
            const author = ZU.capitalizeTitle(cleanedRawAuthor, true);
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'An ninh Thủ đô';

        item.url = url;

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
        "url": "https://www.anninhthudo.vn/suc-manh-tham-lang-cua-hoi-am-gia-dinh-post615937.antd",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tiến Sĩ Nguyễn Ngọc Quỳnh Anh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Chuyên Gia Tâm Lý",
                        "creatorType": "author"
                    },
                    {
                        "name": "Chủ Nhiệm Chương Trình Cử Nhân Tâm Lý Học",
                        "creatorType": "author"
                    },
                    {
                        "name": "Đại Học RMIT Việt Nam",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Sức mạnh của gia đình",
                        "type": 1
                    }
                ],
                "title": "Sức mạnh thầm lặng của hơi ấm gia đình",
                "publicationTitle": "An ninh Thủ đô",
                "section": "Văn hóa - Giải trí",
                "date": "2025-06-27",
                "url": "https://www.anninhthudo.vn/suc-manh-tham-lang-cua-hoi-am-gia-dinh-post615937.antd",
                "abstractNote": "ANTD.VN - Đâu đó trong nhiều lớp học ở Việt Nam, ẩn sau những nụ cười lễ phép của các em học sinh có thể là những làn sóng sức khỏe tâm thần âm thầm len lỏi, cuốn các em theo dòng chảy mệt mỏi và áp lực.",
                "language": "vi",
                "libraryCatalog": "www.anninhthudo.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.anninhthudo.vn/bat-coc-con-rieng-cua-ban-gai-de-niu-keo-tinh-cam-post615964.antd",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Giang An",
                        "creatorType": "author"
                    },
                    {
                        "name": "T. Loan",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Bắt cóc con riêng để níu kéo tình cảm",
                        "type": 1
                    },
                    {
                        "tag": "Níu kéo tình cảm bằng cách bắt cóc con riêng của người tình",
                        "type": 1
                    }
                ],
                "title": "Bắt cóc con riêng của bạn gái để níu kéo tình cảm",
                "publicationTitle": "An ninh Thủ đô",
                "section": "Pháp luật",
                "date": "2025-06-27",
                "url": "https://www.anninhthudo.vn/bat-coc-con-rieng-cua-ban-gai-de-niu-keo-tinh-cam-post615964.antd",
                "abstractNote": "ANTD.VN - Bị nói lời chia tay, Nhật đột nhập vào nhà người yêu khi cô đi làm rồi bắt cóc đứa con, lấy trộm điện thoại để níu kéo tình cảm.",
                "language": "vi",
                "libraryCatalog": "www.anninhthudo.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.anninhthudo.vn/thanh-hang-cung-chong-sanh-doi-tai-su-kien-post616057.antd",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Duy Đức",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Vợ chồng Thanh Hằng",
                        "type": 1
                    },
                    {
                        "tag": "Siêu mẫu Thanh Hằng",
                        "type": 1
                    }
                ],
                "title": "Thanh Hằng cùng chồng sánh đôi tại sự kiện",
                "publicationTitle": "An ninh Thủ đô",
                "section": "Văn hóa - Giải trí",
                "date": "2025-06-29",
                "url": "https://www.anninhthudo.vn/thanh-hang-cung-chong-sanh-doi-tai-su-kien-post616057.antd",
                "abstractNote": "ANTD.VN - Tối qua, siêu mẫu - diễn viên Thanh Hằng thu hút mọi ánh nhìn khi xuất hiện cùng ông xã - nhạc trưởng tài năng Trần Nhật Minh trong một sự kiện đẳng cấp ở TP HCM, đánh dấu một trong những lần hiếm hoi anh sánh bước bên vợ sau gần 2 năm kết hôn.",
                "language": "vi",
                "libraryCatalog": "www.anninhthudo.vn"
            }
        ]
    }
]
/** END TEST CASES **/
