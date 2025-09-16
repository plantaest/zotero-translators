{
    "translatorID": "eb388239-14bd-4ded-b0b9-0c89470a7bec",
    "label": "VnEconomy",
    "creator": "",
    "target": "^https?://vneconomy\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 08:50:29"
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
        const rawAuthorsText = attr(doc, 'meta[name="author"]', 'content');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh|\*/gi, '')
            .replace('- VnEconomy', '– VnEconomy')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'VnEconomy';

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
        "url": "https://vneconomy.vn/vn-index-gap-kho-tai-moc-1700-diem-trong-cho-dong-luc-nang-hang-thang-10.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thu Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chứng khoán",
                        "type": 1
                    }
                ],
                "title": "VN-Index gặp khó tại mốc 1700 điểm, trông chờ động lực nâng hạng tháng 10?",
                "publicationTitle": "VnEconomy",
                "section": "Chứng khoán",
                "date": "2025-09-03",
                "url": "https://vneconomy.vn/vn-index-gap-kho-tai-moc-1700-diem-trong-cho-dong-luc-nang-hang-thang-10.htm",
                "abstractNote": "Ngoại trừ nhóm cổ phiếu chứng khoán đã vượt đỉnh, các nhóm cổ phiếu mang tính dẫn dắt hay vốn hóa đều đã tạo đỉnh và đang dao động trong vùng tái tích lũy tr...",
                "language": "vi",
                "libraryCatalog": "vneconomy.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://vneconomy.vn/truc-tiep-le-dieu-binh-dieu-hanh-ky-niem-80-nam-quoc-khanh-292025.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tạp chí Kinh tế Việt Nam – VnEconomy",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tiêu điểm",
                        "type": 1
                    }
                ],
                "title": "[Trực tiếp]: Lễ diễu binh, diễu hành kỷ niệm 80 năm Quốc khánh 2/9/2025",
                "publicationTitle": "VnEconomy",
                "section": "Tiêu điểm",
                "date": "2025-09-02",
                "url": "https://vneconomy.vn/truc-tiep-le-dieu-binh-dieu-hanh-ky-niem-80-nam-quoc-khanh-292025.htm",
                "abstractNote": "Sáng 2/9, tại Quảng trường Ba Đình lịch sử, Hà Nội sẽ long trọng tổ chức Lễ diễu binh, diễu hành kỷ niệm 80 năm Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việ...",
                "language": "vi",
                "libraryCatalog": "vneconomy.vn",
                "shortTitle": "[Trực tiếp]"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://vneconomy.vn/viet-nam-co-the-tro-thanh-quoc-gia-co-thu-nhap-cao-truoc-nam-2045.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phạm Minh Thụy",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tài chính",
                        "type": 1
                    }
                ],
                "title": "Việt Nam có thể trở thành quốc gia có thu nhập cao trước năm 2045",
                "publicationTitle": "VnEconomy",
                "section": "Tài chính",
                "date": "2025-09-01",
                "url": "https://vneconomy.vn/viet-nam-co-the-tro-thanh-quoc-gia-co-thu-nhap-cao-truoc-nam-2045.htm",
                "abstractNote": "Trong năm tài chính có hiệu lực từ ngày 1/7/2025 - 30/6/2026 của Ngân hàng Thế giới, Việt Nam vẫn được xếp vào nhóm các nền kinh tế có mức thu nhập trung bìn...",
                "language": "vi",
                "libraryCatalog": "vneconomy.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://vneconomy.vn/80-nam-cach-mang-thang-8-va-quoc-khanh-29-ky-vong-lon-khi-buoc-vao-ky-nguyen-moi.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TS. Đỗ Văn Huân",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Tiêu điểm",
                        "type": 1
                    }
                ],
                "title": "80 năm Cách mạng Tháng 8 và Quốc khánh 2/9: Kỳ vọng lớn khi bước vào Kỷ nguyên mới",
                "publicationTitle": "VnEconomy",
                "section": "Tiêu điểm",
                "date": "2025-09-01",
                "url": "https://vneconomy.vn/80-nam-cach-mang-thang-8-va-quoc-khanh-29-ky-vong-lon-khi-buoc-vao-ky-nguyen-moi.htm",
                "abstractNote": "Cách mạng Tháng Tám và Quốc khánh 2/9 tính đến nay đã 80 năm. Trong 80 năm qua, Việt Nam đã đạt được nhiều thành tựu vĩ đại và kỳ vọng lớn khi bước vào Kỷ ng...",
                "language": "vi",
                "libraryCatalog": "vneconomy.vn",
                "shortTitle": "80 năm Cách mạng Tháng 8 và Quốc khánh 2/9"
            }
        ]
    }
]
/** END TEST CASES **/
