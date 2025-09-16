{
    "translatorID": "84cff7d0-331f-4e7f-b909-972a10df5059",
    "label": "Sức khỏe và Đời sống",
    "creator": "",
    "target": "^https?://suckhoedoisong\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-23 04:46:05"
}

function detectWeb(doc, url) {
    const metaArticlePublishedTimeContent = attr(doc, 'meta[property="article:published_time"]', 'content').trim();

    if (metaArticlePublishedTimeContent) {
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
        const rawAuthorsText = text(doc, '.detail-author[data-role="author"]');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh:?/gi, '')
            .split(/-|,|;|\//)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Sức khỏe và Đời sống';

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
        "url": "https://suckhoedoisong.vn/thu-truong-tran-van-thuan-lai-chau-tiep-tuc-quan-tam-nang-chat-luong-kham-chua-benh-day-manh-chuyen-doi-so-y-te-169250317204927718.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thái Bình",
                        "creatorType": "author"
                    },
                    {
                        "name": "Thành Long",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Lai Ch&#226",
                        "type": 1
                    },
                    {
                        "tag": "u",
                        "type": 1
                    }
                ],
                "title": "Thứ trưởng Trần Văn Thuấn: Lai Châu tiếp tục quan tâm nâng chất lượng khám chữa bệnh, đẩy mạnh chuyển đổi số y tế",
                "section": "Y tế",
                "date": "2025-03-17",
                "url": "https://suckhoedoisong.vn/thu-truong-tran-van-thuan-lai-chau-tiep-tuc-quan-tam-nang-chat-luong-kham-chua-benh-day-manh-chuyen-doi-so-y-te-169250317204927718.htm",
                "abstractNote": "Trong chương trình công tác tại Lai Châu, chiều nay (17/3), đoàn công tác của Bộ Y tế do GS.TS. Trần Văn Thuấn - Thứ trưởng Bộ Y tế, Chủ tịch Hội đồng Y khoa Quốc gia làm Trưởng đoàn đã có buổi làm việc với UBND tỉnh Lai Châu",
                "language": "vi",
                "libraryCatalog": "suckhoedoisong.vn",
                "publicationTitle": "Sức khỏe và Đời sống",
                "shortTitle": "Thứ trưởng Trần Văn Thuấn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://suckhoedoisong.vn/loat-san-pham-cua-cong-ty-tnhh-hoang-gia-hoa-binh-duoc-pham-quoc-te-bao-ngoc-bi-bo-y-te-thu-hoi-169250317113048433.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thái Bình",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "thu hồi",
                        "type": 1
                    },
                    {
                        "tag": "Cục An toàn thực phẩm",
                        "type": 1
                    },
                    {
                        "tag": "Công ty TNHH Hoàng Gia Hoà Bình",
                        "type": 1
                    },
                    {
                        "tag": "Công ty TNHH Dược phẩm quốc tế Bảo Ngọc",
                        "type": 1
                    },
                    {
                        "tag": "thực phẩm bảo vệ sức khoẻ MAN PLUS GOLD",
                        "type": 1
                    }
                ],
                "title": "Bộ Y tế thông báo danh sách các cơ quan, đơn vị thuộc và trực thuộc thay đổi tên, cơ cấu tổ chức",
                "section": "Y tế",
                "date": "2025-03-17",
                "url": "https://suckhoedoisong.vn/loat-san-pham-cua-cong-ty-tnhh-hoang-gia-hoa-binh-duoc-pham-quoc-te-bao-ngoc-bi-bo-y-te-thu-hoi-169250317113048433.htm",
                "abstractNote": "SKĐS- Bộ Y tế cho biết, 14 đơn vị đã thay đổi tên và cơ cấu tổ chức, trong đó có 10 đơn vị thuộc Bộ Lao động - Thương binh và Xã hội tiếp nhận về Bộ Y tế.",
                "language": "vi",
                "libraryCatalog": "suckhoedoisong.vn",
                "publicationTitle": "Sức khỏe và Đời sống"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://suckhoedoisong.vn/truoc-nguy-co-tang-ca-mac-soi-bo-truong-bo-y-te-yeu-cau-phai-day-nhanh-chien-dich-tiem-vaccine-phong-soi-169250315210922125.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thái Bình",
                        "creatorType": "author"
                    },
                    {
                        "name": "Trần Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "sởi,ti&#234",
                        "type": 1
                    },
                    {
                        "tag": "m vaccine ph&#242",
                        "type": 1
                    },
                    {
                        "tag": "ng bệnh sởi",
                        "type": 1
                    }
                ],
                "title": "Trước nguy cơ tăng ca mắc sởi, Bộ trưởng Bộ Y tế yêu cầu phải đẩy nhanh chiến dịch tiêm vaccine phòng sởi",
                "section": "Y tế",
                "date": "2025-03-15",
                "url": "https://suckhoedoisong.vn/truoc-nguy-co-tang-ca-mac-soi-bo-truong-bo-y-te-yeu-cau-phai-day-nhanh-chien-dich-tiem-vaccine-phong-soi-169250315210922125.htm",
                "abstractNote": "Bệnh sởi tại Việt Nam trong thời gian tới còn có nguy cơ tiếp tục gia tăng, vẫn cần hết sức thận trọng với nguy cơ bùng phát, do đó, Bộ trưởng Bộ Y tế Đào Hồng Lan đề nghị UBND các tỉnh, thành phố phải đẩy nhanh chiến dịch tiêm vaccine phòng bệnh sởi",
                "language": "vi",
                "libraryCatalog": "suckhoedoisong.vn",
                "publicationTitle": "Sức khỏe và Đời sống"
            }
        ]
    }
]
/** END TEST CASES **/
