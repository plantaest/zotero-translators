{
    "translatorID": "ec70d000-5544-4ffd-8574-bd514130d0e4",
    "label": "Forbes Việt Nam",
    "creator": "",
    "target": "^https?://forbes\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 07:37:08"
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
        const rawAuthorsText = text(doc, '.forbes-single__heading-author > span');
        const rawAuthors = rawAuthorsText
            .split(/,|&/)
            .map(s => s.replace(/.+?:/, '').trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Forbes Việt Nam';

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
        "url": "https://forbes.vn/phu-nu-tu-lap-giau-nhat-nuoc-my-nam-2025/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Kerry A. Dolan",
                        "creatorType": "author"
                    },
                    {
                        "name": "Andrea Murphy",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Phụ nữ tự lập giàu nhất nước Mỹ năm 2025",
                "publicationTitle": "Forbes Việt Nam",
                "date": "2025-08-29",
                "url": "https://forbes.vn/phu-nu-tu-lap-giau-nhat-nuoc-my-nam-2025/",
                "abstractNote": "Những phụ nữ là doanh nhân, giám đốc cấp cao, nghệ sĩ giải trí thành công nhất năm qua, theo xếp hạng của Forbes",
                "language": "vi",
                "libraryCatalog": "forbes.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://forbes.vn/con-duong-cua-ky-lan",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyễn Lan Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Con đường của kỳ lân",
                "publicationTitle": "Forbes Việt Nam",
                "date": "2024-09-10",
                "url": "https://forbes.vn/con-duong-cua-ky-lan/",
                "abstractNote": "Việt Nam có cơ hội xây dựng các công ty kỳ lân hay không khi trào lưu tăng trưởng mạnh của các công ty công nghệ đang chậm lại và giới doanh nhân đang chú trọng hơn đến giải pháp phát triển “ăn chắc mặc bền”?",
                "language": "vi",
                "libraryCatalog": "forbes.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://forbes.vn/startup-xai-cua-elon-musk-co-gang-huy-dong-1-ti-usd/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Zachary Folk",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Startup xAI của Elon Musk cố gắng huy động 1 tỉ USD",
                "publicationTitle": "Forbes Việt Nam",
                "date": "2023-12-05",
                "url": "https://forbes.vn/startup-xai-cua-elon-musk-co-gang-huy-dong-1-ti-usd/",
                "abstractNote": "Trong hồ sơ gửi đến ủy ban Giao dịch Chứng Khoán hôm 5.12, startup xAI của Elon Musk cho biết đang bán 1 tỉ USD vốn cổ phần.",
                "language": "vi",
                "libraryCatalog": "forbes.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://forbes.vn/7-eleven-muon-dau-tu-13-ty-usd-de-mo-rong-mang-luoi-o-nuoc-ngoai/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nikkei Asia",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "7-Eleven muốn đầu tư 13 tỷ USD để mở rộng mạng lưới",
                "publicationTitle": "Forbes Việt Nam",
                "date": "2025-08-29",
                "url": "https://forbes.vn/7-eleven-muon-dau-tu-13-ty-usd-de-mo-rong-mang-luoi-o-nuoc-ngoai/",
                "abstractNote": "Seven & I Holdings, công ty mẹ của chuỗi cửa hàng tiện lợi 7-Eleven đang ấp ủ kế hoạch đầu tư 13,6 tỷ USD trong vài năm tới, nhằm mở rộng mạng lưới tại nước ngoài.",
                "language": "vi",
                "libraryCatalog": "forbes.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://forbes.vn/forbes-30-under-30-nhung-thanh-nien-tao-thay-doi-dua-vao-lan-song-ai",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [],
                "title": "Forbes 30 Under 30: Những thanh niên tạo thay đổi dựa vào làn sóng AI",
                "publicationTitle": "Forbes Việt Nam",
                "date": "2024-09-28",
                "url": "https://forbes.vn/forbes-30-under-30-nhung-thanh-nien-tao-thay-doi-dua-vao-lan-song-ai/",
                "abstractNote": "Danh sách Forbes 30 Under 30 thường niên lần thứ 13 với 600 gương mặt dám nghĩ dám làm trong 20 ngành và dự báo trước tương lai của thế giới.",
                "language": "vi",
                "libraryCatalog": "forbes.vn",
                "shortTitle": "Forbes 30 Under 30"
            }
        ]
    }
]
/** END TEST CASES **/
