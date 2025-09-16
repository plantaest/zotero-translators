{
    "translatorID": "8a7826ea-93b6-4e83-a524-b8e933c197a8",
    "label": "Thời báo Ngân hàng",
    "creator": "",
    "target": "^https?://thoibaonganhang\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-11 08:06:20"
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
        const rawAuthorsText = text(doc, '.tbnh-author-meta > .tbnh-author-link');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh:?/gi, '')
            .split(/và|-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Thời báo Ngân hàng';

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
        "url": "https://thoibaonganhang.vn/thong-doc-nhnn-nguyen-thi-hong-duoc-global-finance-xep-hang-a-169995.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "LĐ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Global Finance",
                        "type": 1
                    },
                    {
                        "tag": "Thống đốc Ngân hàng Trung ương",
                        "type": 1
                    }
                ],
                "title": "Thống đốc NHNN Nguyễn Thị Hồng được Global Finance xếp hạng A+",
                "publicationTitle": "Thời báo Ngân hàng",
                "section": "Ngân hàng",
                "date": "2025-09-10",
                "url": "https://thoibaonganhang.vn/thong-doc-nhnn-nguyen-thi-hong-duoc-global-finance-xep-hang-a-169995.html",
                "abstractNote": "Tạp chí Global Finance mới đây đã công bố danh sách các Thống đốc Ngân hàng Trung ương đạt mức xếp hạng cao nhất, gồm “A+”, “A” hoặc “A-”, trong Báo cáo Xếp hạng Thống đốc Ngân hàng Trung ương 2025. Trong đó Thống đốc NHNN Nguyễn Thị Hồng được xếp hạng A+",
                "language": "vi",
                "libraryCatalog": "thoibaonganhang.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thoibaonganhang.vn/ngan-hang-doanh-nghiep-san-sang-tham-gia-thi-truong-vang-169944.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nhóm PV",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hoàng Giáp",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "NHNN",
                        "type": 1
                    },
                    {
                        "tag": "vàng",
                        "type": 1
                    }
                ],
                "title": "Ngân hàng, doanh nghiệp sẵn sàng tham gia thị trường vàng",
                "publicationTitle": "Thời báo Ngân hàng",
                "section": "Thị trường tiền tệ",
                "date": "2025-09-09",
                "url": "https://thoibaonganhang.vn/ngan-hang-doanh-nghiep-san-sang-tham-gia-thi-truong-vang-169944.html",
                "abstractNote": "Việc xóa bỏ cơ chế độc quyền sản xuất vàng miếng mở đường cho các doanh nghiệp và ngân hàng thương mại (NHTM) tham gia sâu hơn vào thị trường vàng. NHNN cũng sẽ phối hợp chặt chẽ với các cơ quan chức năng để triển khai thực hiện ngay chỉ đạo của Thủ tướng",
                "language": "vi",
                "libraryCatalog": "thoibaonganhang.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thoibaonganhang.vn/bai-toan-thuong-mai-asean-nhung-nuoc-di-trong-boi-canh-bien-dong-169975.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Runa Baksi",
                        "creatorType": "author"
                    },
                    {
                        "name": "Surajit Rakshit",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "thương mại toàn cầu",
                        "type": 1
                    },
                    {
                        "tag": "bất ổn",
                        "type": 1
                    }
                ],
                "title": "Bài toán thương mại ASEAN: Những nước đi trong bối cảnh biến động",
                "publicationTitle": "Thời báo Ngân hàng",
                "section": "Việt Nam - Kỷ nguyên vươn mình",
                "date": "2025-09-10",
                "url": "https://thoibaonganhang.vn/bai-toan-thuong-mai-asean-nhung-nuoc-di-trong-boi-canh-bien-dong-169975.html",
                "abstractNote": "Hệ thống thương mại toàn cầu đang đứng trước một bước ngoặt quan trọng. Dưới tác động của sự bất ổn do căng thẳng địa chính trị, những thay đổi về công nghệ và trọng tâm chuyển dịch sang lợi ích quốc gia, luật chơi trên bàn cờ thế giới đang được viết lại.",
                "language": "vi",
                "libraryCatalog": "thoibaonganhang.vn",
                "shortTitle": "Bài toán thương mại ASEAN"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thoibaonganhang.vn/ngan-hang-co-duoc-tu-choi-cho-vay-de-gop-von-vao-cong-ty-co-phan-chua-niem-yet-khong-170027.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Pháp luật Ngân hàng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Ngân hàng có được từ chối cho vay để góp vốn vào công ty cổ phần chưa niêm yết không?",
                        "type": 1
                    }
                ],
                "title": "Ngân hàng có được từ chối cho vay để góp vốn vào công ty cổ phần chưa niêm yết không?",
                "publicationTitle": "Thời báo Ngân hàng",
                "section": "Tư vấn pháp luật ngân hàng",
                "date": "2025-09-11",
                "url": "https://thoibaonganhang.vn/ngan-hang-co-duoc-tu-choi-cho-vay-de-gop-von-vao-cong-ty-co-phan-chua-niem-yet-khong-170027.html",
                "abstractNote": "Ngân hàng có được từ chối cho vay để góp vốn vào công ty cổ phần chưa niêm yết không?",
                "language": "vi",
                "libraryCatalog": "thoibaonganhang.vn"
            }
        ]
    }
]
/** END TEST CASES **/
