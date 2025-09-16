{
    "translatorID": "d67704e1-2db7-4c52-950c-24025a1640b9",
    "label": "Tia Sáng",
    "creator": "",
    "target": "^https?://tiasang\\.com\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-05 08:04:21"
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
        let rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/ - |,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        if (rawAuthorsText === '.') {
            rawAuthors = Array.from(doc.querySelectorAll('.entry-content p'))
                .filter(p => Array.from(p.querySelectorAll('em'))
                    .some(em => /dịch|tổng hợp/i.test(em.textContent)))
                .map(p => p.querySelector('strong:first-of-type')?.textContent?.trim())
                .filter(Boolean);
        }
        for (const rawAuthor of [...new Set(rawAuthors)]) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Tia Sáng';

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
        "url": "https://tiasang.com.vn/tin-noi-bat/tieu-diem/mo-hinh-nao-de-cong-nhan-qua-trinh-hoc-phi-chinh-quy/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đặng Hoàng Vị",
                        "creatorType": "author"
                    },
                    {
                        "name": "Đặng Thu Giang",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Mô hình nào để công nhận quá trình học phi chính quy?",
                "publicationTitle": "Tia Sáng",
                "date": "2025-07-14",
                "url": "https://tiasang.com.vn/tin-noi-bat/tieu-diem/mo-hinh-nao-de-cong-nhan-qua-trinh-hoc-phi-chinh-quy/",
                "abstractNote": "Nếu không kịp thời tái cấu trúc cách tiếp cận, tăng cường đầu tư vào hệ thống đánh giá và xây dựng cơ chế công nhận năng lực đã có từ trước của người học thì sẽ không mang lại chuyển biến thực chất nào cho năng lực cạnh tranh của nguồn nhân lực Việt Nam.",
                "language": "vi",
                "libraryCatalog": "tiasang.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tiasang.com.vn/khoa-hoc-cong-nghe/su-hinh-thanh-ly-thuyet-luong-tu-tu-nung-nau-cua-born-den-ba-dot-pha-hien-thuc-hoa-cua-heisenberg/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đỗ Vân Nam",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Sự hình thành Lý thuyết lượng tử: Từ nung nấu của Born đến ba đột phá hiện thực hóa của Heisenberg",
                "publicationTitle": "Tia Sáng",
                "date": "2025-09-04",
                "url": "https://tiasang.com.vn/khoa-hoc-cong-nghe/su-hinh-thanh-ly-thuyet-luong-tu-tu-nung-nau-cua-born-den-ba-dot-pha-hien-thuc-hoa-cua-heisenberg/",
                "abstractNote": "Heisenberg đã “đứng trên vai hai người khổng lồ” Niels Bohr và Max Born để từ đó đưa ra các đề xuất căn bản đặt nền móng cho hình thức luận toán học của cơ học lượng tử.",
                "language": "vi",
                "libraryCatalog": "tiasang.com.vn",
                "shortTitle": "Sự hình thành Lý thuyết lượng tử"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tiasang.com.vn/khoa-hoc-cong-nghe/loai-sau-bien-tao-ra-mau-vang-doc-to-duoc-tim-thay-trong-tranh-rembrandt-va-cezannel/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Anh Vũ",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Loài sâu biển tạo ra màu vàng độc tố được tìm thấy trong tranh Rembrandt và Cézannel",
                "publicationTitle": "Tia Sáng",
                "date": "2025-09-05",
                "url": "https://tiasang.com.vn/khoa-hoc-cong-nghe/loai-sau-bien-tao-ra-mau-vang-doc-to-duoc-tim-thay-trong-tranh-rembrandt-va-cezannel/",
                "abstractNote": "Paralvinella hessleri là loài động vật đầu tiên được phát hiện có thể tạo ra thư hoàng (orpiment), một nguyên liệu mà các nghệ sĩ đã sử dụng trong hàng thế kỷ.",
                "language": "vi",
                "libraryCatalog": "tiasang.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tiasang.com.vn/van-hoa/suc-ep-khi-hau-va-su-sup-do-cua-cac-nen-van-minh-co-dai/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Anh Vũ",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Sức ép khí hậu và sự sụp đổ của các nền văn minh cổ đại",
                "publicationTitle": "Tia Sáng",
                "date": "2025-08-30",
                "url": "https://tiasang.com.vn/van-hoa/suc-ep-khi-hau-va-su-sup-do-cua-cac-nen-van-minh-co-dai/",
                "abstractNote": "Trong số những nền văn minh tồn tại trong lịch sử, đã có bao nhiêu nền văn minh đã trỗi dậy rồi suy tàn vì biến đổi khí hậu?",
                "language": "vi",
                "libraryCatalog": "tiasang.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tiasang.com.vn/tin-tuc/te-bao-ung-thu-ngu-trong-phoi-co-the-bi-danh-thuc-boi-covid-va-cum/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [],
                "title": "Tế bào ung thư “ngủ” trong phổi có thể bị đánh thức bởi Covid và cúm",
                "publicationTitle": "Tia Sáng",
                "date": "2025-08-21",
                "url": "https://tiasang.com.vn/tin-tuc/te-bao-ung-thu-ngu-trong-phoi-co-the-bi-danh-thuc-boi-covid-va-cum/",
                "abstractNote": "Phát hiện nàydường như cũng đúng với con người. Dữ liệu từ hàng nghìn người cho thấy nhiễm virus SARS-CoV-2 liên quan đến nguy cơ tử vong do ung thư tăng gần gấp đôi, giúp giải thích vì sao tỷ lệ tử vong do ung thư tăng mạnh trong giai đoạn đầu của đại dịch COVID-19.",
                "language": "vi",
                "libraryCatalog": "tiasang.com.vn"
            }
        ]
    }
]
/** END TEST CASES **/
