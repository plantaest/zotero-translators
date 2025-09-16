{
    "translatorID": "f674de43-5cc4-48de-bf20-6aa7cae72752",
    "label": "Tuổi Trẻ",
    "creator": "",
    "target": "^https?://tuoitre\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-06-20 00:00:00"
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
        const rawAuthors = rawAuthorsText.split(';');
        for (const rawAuthor of rawAuthors) {
            const author = ZU.capitalizeTitle(rawAuthor, true);
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Tuổi Trẻ';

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
        "url": "https://tuoitre.vn/my-ky-sac-lenh-han-che-visa-du-hoc-harvard-20250605092528737.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tâm Dương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tuyển sinh",
                        "type": 1
                    },
                    {
                        "tag": "sinh viên quốc tế",
                        "type": 1
                    },
                    {
                        "tag": "harvard",
                        "type": 1
                    },
                    {
                        "tag": "trump",
                        "type": 1
                    },
                    {
                        "tag": "bậc đại học",
                        "type": 1
                    }
                ],
                "title": "Mỹ ký sắc lệnh hạn chế visa du học Harvard",
                "publicationTitle": "Tuổi Trẻ",
                "section": "Thế giới",
                "date": "2025-06-05",
                "url": "https://tuoitre.vn/my-ky-sac-lenh-han-che-visa-du-hoc-harvard-20250605092528737.htm",
                "abstractNote": "Tổng thống Trump cho rằng việc Đại học Harvard nhận sinh viên quốc tế là 'mối đe dọa đối với nước Mỹ', và đã ký sắc lệnh siết chặt việc cấp visa cho du học sinh muốn theo học tại trường này.",
                "language": "vi",
                "libraryCatalog": "tuoitre.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tuoitre.vn/trao-giai-cho-cac-nhac-si-sang-tac-ca-khuc-ve-bao-tuoi-tre-20250604133615242.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hoài Phương",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hoàng Lê",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "báo tuổi trẻ",
                        "type": 1
                    },
                    {
                        "tag": "tuổi trẻ",
                        "type": 1
                    },
                    {
                        "tag": "sáng tác ca khúc",
                        "type": 1
                    },
                    {
                        "tag": "50 năm",
                        "type": 1
                    },
                    {
                        "tag": "nguyễn phi hùng",
                        "type": 1
                    }
                ],
                "title": "Trao giải cho các nhạc sĩ sáng tác ca khúc về báo Tuổi Trẻ",
                "publicationTitle": "Tuổi Trẻ",
                "section": "Văn hóa",
                "date": "2025-06-04",
                "url": "https://tuoitre.vn/trao-giai-cho-cac-nhac-si-sang-tac-ca-khuc-ve-bao-tuoi-tre-20250604133615242.htm",
                "abstractNote": "Báo Tuổi Trẻ trao giải cho các nhạc sĩ có những sáng tác hay về báo nhân kỷ niệm 50 năm ngày thành lập.",
                "language": "vi",
                "libraryCatalog": "tuoitre.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://tuoitre.vn/de-thi-van-lop-10-tp-hcm-thi-sinh-khen-de-hay-gan-gui-20250605194213657.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thanh Hiệp",
                        "creatorType": "author"
                    },
                    {
                        "name": "Mỹ Dung",
                        "creatorType": "author"
                    },
                    {
                        "name": "Trọng Nhân",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hồ Nhưỡng",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hoàng Hương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "tuyển sinh lớp 10",
                        "type": 1
                    },
                    {
                        "tag": "thi vào lớp 10",
                        "type": 1
                    },
                    {
                        "tag": "đề văn",
                        "type": 1
                    }
                ],
                "title": "Đề thi văn lớp 10 TP.HCM: Thí sinh khen đề hay, gần gũi",
                "publicationTitle": "Tuổi Trẻ",
                "section": "Giáo dục",
                "date": "2025-06-06",
                "url": "https://tuoitre.vn/de-thi-van-lop-10-tp-hcm-thi-sinh-khen-de-hay-gan-gui-20250605194213657.htm",
                "abstractNote": "10h sáng, thí sinh hết giờ làm bài môn thi ngữ văn kỳ thi vào lớp 10 ở TP.HCM. Nhiều thí sinh nhận xét đề hay, gần gũi và vừa sức với đa số học sinh.",
                "language": "vi",
                "libraryCatalog": "tuoitre.vn",
                "shortTitle": "Đề thi văn lớp 10 TP.HCM"
            }
        ]
    }
]
/** END TEST CASES **/
