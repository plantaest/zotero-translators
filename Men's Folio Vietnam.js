{
    "translatorID": "19f2f0dd-e54c-4015-8d94-b1ea5d54b3b6",
    "label": "Men's Folio Vietnam",
    "creator": "",
    "target": "^https?://mensfolio\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 16:35:01"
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
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.language = 'vi';

        item.publicationTitle = 'Men\'s Folio Vietnam';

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
        "url": "https://mensfolio.vn/guong-mat-trang-bia-song-luan-just-give-time-time/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Huyền My Trương",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Gương mặt trang bìa Song Luân - Just give time, time!",
                "publicationTitle": "Men's Folio Vietnam",
                "date": "2025-05-21",
                "url": "https://mensfolio.vn/guong-mat-trang-bia-song-luan-just-give-time-time/",
                "abstractNote": "Thời gian không nói nhưng luôn dạy. Vậy thời gian đã tôi luyện một Song Luân thế nào qua năm tháng? 15 năm bước đi giữa nghệ thuật là một hành trình bền bỉ qua lớp lớp tầng sâu của tâm thức, nơi Song Luân là kẻ hành hương lặng lẽ, miệt mài dò dẫm trong thế giới nội tâm của mình.",
                "language": "vi",
                "libraryCatalog": "mensfolio.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://mensfolio.vn/dresscode-playful-khi-tham-do-hoa-thanh-san-dien-sang-tao-tai-grooming-m-merging-faces-awards-2025/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thai Khang Pham",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Dresscode “Playful” – Khi thảm đỏ hóa thành sàn diễn sáng tạo tại Grooming & M-Merging Faces Awards 2025",
                "publicationTitle": "Men's Folio Vietnam",
                "date": "2025-08-26",
                "url": "https://mensfolio.vn/dresscode-playful-khi-tham-do-hoa-thanh-san-dien-sang-tao-tai-grooming-m-merging-faces-awards-2025/",
                "abstractNote": "Một cuộc chơi “Playful” với nguồn năng lượng tươi trẻ, thỏa sức hết mình tại Grooming & M-Merging Faces Awards 2025. Nơi mà màu sắc, họa tiết và phom dáng là tiếng nói, là cá tính và là sự sáng tạo được vinh danh trên thảm đỏ.",
                "language": "vi",
                "libraryCatalog": "mensfolio.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://mensfolio.vn/mens-folio-grooming-m-merging-faces-awards-2025-14-thuong-hieu-duoc-vinh-danh-trong-dem-trao-giai/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "mensfolio",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Men’s Folio Grooming & M-Merging Faces Awards 2025: 14 thương hiệu được vinh danh trong đêm trao giải",
                "publicationTitle": "Men's Folio Vietnam",
                "date": "2025-08-28",
                "url": "https://mensfolio.vn/mens-folio-grooming-m-merging-faces-awards-2025-14-thuong-hieu-duoc-vinh-danh-trong-dem-trao-giai/",
                "abstractNote": "Tại Men’s Folio Grooming & M-Merging Faces Awards 2025, chúng tôi mang đến một buổi tối đầy màu sắc và xúc cảm, nơi những sản phẩm chăm sóc sắc đẹp cho phái mạnh được vinh danh trên khấu với 15 hạng mục đề cử.",
                "language": "vi",
                "libraryCatalog": "mensfolio.vn",
                "shortTitle": "Men’s Folio Grooming & M-Merging Faces Awards 2025"
            }
        ]
    }
]
/** END TEST CASES **/
