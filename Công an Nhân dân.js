{
    "translatorID": "7267012c-cb17-4570-a083-0fe41c2e743a",
    "label": "Công an Nhân dân",
    "creator": "",
    "target": "^https?://cand\\.com\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-23 04:46:05"
}

function detectWeb(doc, url) {
    const hasArticleBody = doc.querySelector('.entry-content');

    if (hasArticleBody) {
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
        const rawAuthorsText = text(doc, '.box-author');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|–|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Công an Nhân dân';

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
        "url": "https://cand.com.vn/Chong-dien-bien-hoa-binh/nhan-dien-thu-doan-loi-dung-tri-tue-nhan-tao-de-tac-dong-tu-dien-bien-tu-chuyen-hoa-i777473/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Chu Thắng",
                        "creatorType": "author"
                    },
                    {
                        "name": "Trịnh Thúy",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Nhận diện thủ đoạn lợi dụng trí tuệ nhân tạo để tác động “tự diễn biến”, “tự chuyển hoá”",
                "publicationTitle": "Công an Nhân dân",
                "url": "https://cand.com.vn/Chong-dien-bien-hoa-binh/nhan-dien-thu-doan-loi-dung-tri-tue-nhan-tao-de-tac-dong-tu-dien-bien-tu-chuyen-hoa-i777473/",
                "abstractNote": "AI là một thành tựu vượt bậc của khoa học kỹ thuật hiện đại, nhưng đồng thời cũng là con dao hai lưỡi nếu bị lạm dụng. Việc các thế lực thù địch, phản động, cơ hội chính trị khai thác AI để tấn công nền tảng tư tưởng của Đảng ta là một cảnh báo đối với toàn xã hội...",
                "language": "vi",
                "libraryCatalog": "cand.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://cand.com.vn/Chong-dien-bien-hoa-binh/nhan-dien-luan-dieu-xuyen-tac-ve-vai-tro-vi-tri-hinh-anh-luc-luong-cand-i778204/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Liêm Chính",
                        "creatorType": "author"
                    },
                    {
                        "name": "Bình Nguyên",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Nhận diện luận điệu xuyên tạc về vai trò, vị trí, hình ảnh lực lượng CAND",
                "publicationTitle": "Công an Nhân dân",
                "url": "https://cand.com.vn/Chong-dien-bien-hoa-binh/nhan-dien-luan-dieu-xuyen-tac-ve-vai-tro-vi-tri-hinh-anh-luc-luong-cand-i778204/",
                "abstractNote": "Trải qua 80 năm xây dựng và trưởng thành, lực lượng CAND đã không ngừng lớn mạnh, được tôi luyện trong chiến đấu, trở thành “lá chắn thép” bảo vệ Đảng, Nhà nước và nhân dân. Tuy nhiên, các thế lực thù địch, phản động luôn tìm cách chống phá bằng thủ đoạn bôi nhọ hình ảnh, xuyên tạc vị trí, vai trò lãnh đạo của Đảng đối với CAND, kích động người dân chống lại Công an.",
                "language": "vi",
                "libraryCatalog": "cand.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://cand.com.vn/Hoat-dong-LL-CAND/lan-toa-suc-manh-chuyen-doi-so-trong-chinh-quyen-dia-phuong-hai-cap-i778406/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hoàng Phong",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Lan tỏa sức mạnh chuyển đổi số trong chính quyền địa phương hai cấp",
                "publicationTitle": "Công an Nhân dân",
                "url": "https://cand.com.vn/Hoat-dong-LL-CAND/lan-toa-suc-manh-chuyen-doi-so-trong-chinh-quyen-dia-phuong-hai-cap-i778406/",
                "abstractNote": "Trong dòng chảy mãnh liệt của cách mạng công nghiệp 4.0, chuyển đổi số không chỉ là một xu thế buộc phải làm, mà là ngọn lửa soi sáng con đường xây dựng đất nước Việt Nam hiện đại, minh bạch và phát triển bền vững.",
                "language": "vi",
                "libraryCatalog": "cand.com.vn"
            }
        ]
    }
]
/** END TEST CASES **/
