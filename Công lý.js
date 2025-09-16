{
    "translatorID": "6afd1074-c7c9-4042-b679-3a485792dbb6",
    "label": "Công lý",
    "creator": "",
    "target": "^https?://congly\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 15:58:03"
}

function detectWeb(doc, url) {
    const publishedTime = attr(doc, 'meta[property="article:published_time"]', 'content');

    if (publishedTime) {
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
        const rawAuthorsText = text(doc, '.block-sc-author');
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

        item.publicationTitle = 'Công lý';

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
        "url": "https://congly.vn/chu-tich-nuoc-luong-cuong-den-bac-kinh-trung-quoc-du-le-ky-niem-80-nam-chien-thang-phat-xit-cua-nhan-dan-the-gioi-490799.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hoài Nam",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Chủ tịch nước Lương Cường",
                        "type": 1
                    }
                ],
                "title": "Chủ tịch nước Lương Cường đến Bắc Kinh (Trung Quốc) dự Lễ kỷ niệm 80 năm chiến thắng phát xít của nhân dân thế giới",
                "publicationTitle": "Công lý",
                "section": "Chính trị",
                "date": "2025-09-02",
                "url": "https://congly.vn/chu-tich-nuoc-luong-cuong-den-bac-kinh-trung-quoc-du-le-ky-niem-80-nam-chien-thang-phat-xit-cua-nhan-dan-the-gioi-490799.html",
                "abstractNote": "Theo đặc phái viên TTXVN, vào lúc 21h20 tối 2/9 theo giờ địa phương (tối cùng ngày theo giờ Việt Nam), chuyên cơ chở Chủ tịch nước Lương Cường và đoàn đại biểu cấp cao Việt Nam đã tới sân bay quốc tế ở thủ đô Bắc Kinh, bắt đầu chương trình tham dự Lễ kỷ niệm 80 năm chiến thắng phát xít của nhân dân thế giới và làm việc tại Trung Quốc từ ngày 2-4/9 theo lời mời của Tổng Bí thư Ban Chấp hành Trung ương Đảng Cộng sản Trung Quốc, Chủ tịch nước Cộng hòa nhân dân Trung Hoa Tập Cận Bình.",
                "language": "vi",
                "libraryCatalog": "congly.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://congly.vn/nguoi-dan-doi-mua-xem-chuong-trinh-nghe-thuat-o-3-diem-cau-tp-hcm-490796.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Nhóm PV TP.HCM",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "nghệ thuật",
                        "type": 1
                    }
                ],
                "title": "Người dân \"đội mưa\" xem chương trình nghệ thuật ở 3 điểm cầu TP.HCM",
                "publicationTitle": "Công lý",
                "section": "Đời sống",
                "date": "2025-09-02",
                "url": "https://congly.vn/nguoi-dan-doi-mua-xem-chuong-trinh-nghe-thuat-o-3-diem-cau-tp-hcm-490796.html",
                "abstractNote": "Tối 2/9, hàng ngàn người đổ về phường Sài Gòn, phường Bình Dương và phường Vũng Tàu, TP.HCM để thưởng thức chương trình \"Ánh sao độc lập\" và chờ xem pháo hoa mừng Tết Độc lập.",
                "language": "vi",
                "libraryCatalog": "congly.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://congly.vn/luong-khach-tham-trien-lam-thanh-tuu-dat-nuoc-dat-ky-luc-tand-tiep-tuc-ghi-dau-an-490659.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đức Sơn",
                        "creatorType": "author"
                    },
                    {
                        "name": "Dương Dũng",
                        "creatorType": "author"
                    },
                    {
                        "name": "Văn Lịnh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Triển lãm",
                        "type": 1
                    }
                ],
                "title": "Lượng khách thăm Triển lãm thành tựu đất nước đạt kỷ lục, TAND tiếp tục ghi dấu ấn",
                "publicationTitle": "Công lý",
                "section": "Tiêu điểm",
                "date": "2025-08-31",
                "url": "https://congly.vn/luong-khach-tham-trien-lam-thanh-tuu-dat-nuoc-dat-ky-luc-tand-tiep-tuc-ghi-dau-an-490659.html",
                "abstractNote": "Trong hàng trăm gian trưng bày đa dạng tại Triển lãm thành tựu đất nước “80 năm hành trình Độc lập - Tự do - Hạnh phúc”, gian trưng bày của Tòa án nhân dân tiếp tục ghi nhiều dấu ấn trong lòng khách tham quan.",
                "language": "vi",
                "libraryCatalog": "congly.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://congly.vn/truong-dai-hoc-tra-vinh-co-ba-nghanh-dat-kiem-dinh-abet-hoa-ky-490426.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Xuân Phương",
                        "creatorType": "author"
                    },
                    {
                        "name": "Thành Nhớ",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Trường Đại học Trà Vinh",
                        "type": 1
                    }
                ],
                "title": "Trường Đại học Trà Vinh có ba nghành đạt kiểm định ABET (Hoa Kỳ)",
                "publicationTitle": "Công lý",
                "section": "Giáo dục",
                "date": "2025-08-29",
                "url": "https://congly.vn/truong-dai-hoc-tra-vinh-co-ba-nghanh-dat-kiem-dinh-abet-hoa-ky-490426.html",
                "abstractNote": "Trường Đại học Trà Vinh (TVU) vừa ghi dấu thêm một cột mốc quan trọng trong hành trình nâng cao chất lượng đào tạo nhà trường khi chính thức có thêm 03 ngành kỹ thuật đạt chuẩn kiểm định quốc tế ABET (Hoa Kỳ).",
                "language": "vi",
                "libraryCatalog": "congly.vn"
            }
        ]
    }
]
/** END TEST CASES **/
