{
    "translatorID": "5a8a3476-cb42-4dfa-a132-fce5bf58e07b",
    "label": "Kinh tế & Đô thị",
    "creator": "",
    "target": "^https?://kinhtedothi\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-28 02:43:25"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.article-author');

    if (hasArticleRelatedNode) {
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
        const rawAuthorsText = attr(doc, 'li.author-thumbnail', 'title');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)/g, '')
            .split(/-/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const author = ZU.capitalizeTitle(rawAuthor, true);
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type":"NewsArticle"'));
        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);
            item.date = ZU.strToISO(data.datePublished);
        }

        item.publicationTitle = 'Kinh tế & Đô thị';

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
        "url": "https://kinhtedothi.vn/ha-noi-chuyen-bien-manh-me-tren-moi-linh-vuc-sau-3-nam-thuc-hien-nghi-quyet-so-15-nq-tw.821292.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nguyên Bảo",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Hà Nội chuyển biến mạnh mẽ trên mọi lĩnh vực sau 3 năm thực hiện Nghị quyết số 15-NQ/TW",
                "publicationTitle": "Kinh tế & Đô thị",
                "url": "https://kinhtedothi.vn/ha-noi-chuyen-bien-manh-me-tren-moi-linh-vuc-sau-3-nam-thuc-hien-nghi-quyet-so-15-nq-tw.821292.html",
                "abstractNote": "Kinhtedothi - Sau 3 năm triển khai Nghị quyết số 15-NQ/TW ngày 5/5/2022 của Bộ Chính trị về “phương hướng, nhiệm vụ phát triển Thủ đô Hà Nội đến năm 2030, tầm nhìn đến năm 2045”, Thủ đô Hà Nội đã đạt nhiều kết quả quan trọng trong xây dựng, chỉnh đốn Đảng, phát triển hệ thống chính trị, củng cố an ninh – quốc phòng, nâng cao hiệu quả hoạt động chính quyền và phát huy sức mạnh đại đoàn kết toàn dân.",
                "language": "vi",
                "libraryCatalog": "kinhtedothi.vn",
                "date": "2025-08-26"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kinhtedothi.vn/an-toan-thuc-pham-mua-mua-bao-du-tru-thong-minh-song-khoe-manh.821895.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hoa Ngân",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "An toàn thực phẩm mùa mưa bão: Dự trữ thông minh, sống khỏe mạnh",
                "publicationTitle": "Kinh tế & Đô thị",
                "url": "https://kinhtedothi.vn/an-toan-thuc-pham-mua-mua-bao-du-tru-thong-minh-song-khoe-manh.821895.html",
                "abstractNote": "Kinhtedothi - Mỗi mùa mưa bão đến, cùng với nỗi lo nhà cửa, tài sản, người dân còn đối diện thách thức lớn về vấn đề lương thực, thực phẩm và nước uống. Không ít gia đình vội vã tích trữ nhiều loại thực phẩm, nhưng nếu không bảo quản đúng cách, đây lại có thể trở thành mối nguy tiềm ẩn cho sức khỏe.",
                "language": "vi",
                "libraryCatalog": "kinhtedothi.vn",
                "date": "2025-08-26",
                "shortTitle": "An toàn thực phẩm mùa mưa bão"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://kinhtedothi.vn/ha-noi-chi-tiet-40-dia-diem-phat-luong-thuc-nhu-yeu-pham-mien-phi-cho-nguoi-xem-dieu-binh.821626.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Khang Nhi",
                        "creatorType": "author"
                    },
                    {
                        "name": "Ngọc Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Hà Nội: Chi tiết 40 địa điểm phát lương thực, nhu yếu phẩm miễn phí cho người xem diễu binh",
                "publicationTitle": "Kinh tế & Đô thị",
                "url": "https://kinhtedothi.vn/ha-noi-chi-tiet-40-dia-diem-phat-luong-thuc-nhu-yeu-pham-mien-phi-cho-nguoi-xem-dieu-binh.821626.html",
                "abstractNote": "Kinhtedothi - Nhằm đóng góp một phần công sức của tuổi trẻ Thủ đô vào Lễ kỷ niệm 80 năm Quốc khánh, Đoàn TNCS Hồ Chí Minh TP Hà Nội bố trí 40 điểm cấp phát lương thực, nhu yếu phẩm miễn phí cho người dân và lực lượng tham gia diễu binh, diễu hành...",
                "language": "vi",
                "libraryCatalog": "kinhtedothi.vn",
                "date": "2025-08-26",
                "shortTitle": "Hà Nội"
            }
        ]
    }
]
/** END TEST CASES **/
