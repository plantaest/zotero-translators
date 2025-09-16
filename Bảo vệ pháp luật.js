{
    "translatorID": "102bc3ea-857a-4049-9603-e8c4995af3d7",
    "label": "Bảo vệ pháp luật",
    "creator": "",
    "target": "^https?://baovephapluat\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-11 08:26:34"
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
        const rawAuthorsText = text(doc, '.tacgia');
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

        item.publicationTitle = 'Bảo vệ pháp luật';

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
        "url": "https://baovephapluat.vn/80-hanh-trinh-doc-lap-tu-do-hanh-phuc/lanh-dao-vksnd-toi-cao-tham-quan-trien-lam-80-nam-thanh-tuu-dat-nuoc-184207.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Công Ngọc",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Lãnh đạo VKSND tối cao",
                        "type": 1
                    },
                    {
                        "tag": "Triển lãm 80 năm thành tựu đất nước",
                        "type": 1
                    },
                    {
                        "tag": "Quốc khánh 2/9",
                        "type": 1
                    }
                ],
                "title": "Lãnh đạo VKSND tối cao tham quan Triển lãm 80 năm thành tựu đất nước",
                "publicationTitle": "Bảo vệ pháp luật",
                "section": "80 năm hành trình Độc lập - Tự do - Hạnh phúc",
                "date": "2025-09-10",
                "url": "https://baovephapluat.vn/80-hanh-trinh-doc-lap-tu-do-hanh-phuc/lanh-dao-vksnd-toi-cao-tham-quan-trien-lam-80-nam-thanh-tuu-dat-nuoc-184207.html",
                "abstractNote": "Trong không khí trang trọng và đầy tự hào, sáng 10 9, Đoàn lãnh đạo VKSND tối cao đã tới tham quan Triển lãm thành tựu đất nước - “80 năm Hành trình Độc lập - Tự do - Hạnh phúc – một sự kiện chính trị, văn hóa có ý nghĩa đặc biệt nhân kỷ niệm 80 năm Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam (2 9 1945 – 2 9 2025).",
                "language": "vi",
                "libraryCatalog": "baovephapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baovephapluat.vn/phap-dinh/ky-an/vien-kiem-sat-khang-dinh-vu-an-tap-doan-thuan-an-la-dien-hinh-vi-pham-quy-dinh-ve-dau-thau-184213.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Hồng Nguyên",
                        "creatorType": "author"
                    },
                    {
                        "name": "Vũ Phương",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Viện kiểm sát",
                        "type": 1
                    },
                    {
                        "tag": "tập đoàn",
                        "type": 1
                    },
                    {
                        "tag": "thuận an",
                        "type": 1
                    },
                    {
                        "tag": "quy định",
                        "type": 1
                    },
                    {
                        "tag": "đấu thầu",
                        "type": 1
                    },
                    {
                        "tag": "điển hình",
                        "type": 1
                    },
                    {
                        "tag": "khẳng định",
                        "type": 1
                    },
                    {
                        "tag": "vi phạm",
                        "type": 1
                    }
                ],
                "title": "Viện kiểm sát khẳng định: Vụ án Tập đoàn Thuận An là điển hình vi phạm quy định về đấu thầu",
                "publicationTitle": "Bảo vệ pháp luật",
                "section": "Kỳ án",
                "date": "2025-09-11",
                "url": "https://baovephapluat.vn/phap-dinh/ky-an/vien-kiem-sat-khang-dinh-vu-an-tap-doan-thuan-an-la-dien-hinh-vi-pham-quy-dinh-ve-dau-thau-184213.html",
                "abstractNote": "Sáng 11 9, tại phiên tòa xét xử 29 bị cáo trong vụ án sai phạm về đấu thầu xảy ra tại Tập đoàn Thuận An và nhiều địa phương bước sang ngày làm việc thứ tư, đại diện VKSND TP Hà Nội đã có phần đối đáp lại quan điểm bào chữa của các luật sư, làm rõ tính xác đáng bản cáo trạng cùng mức án đã đề nghị trước đó.",
                "language": "vi",
                "libraryCatalog": "baovephapluat.vn",
                "shortTitle": "Viện kiểm sát khẳng định"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baovephapluat.vn/thoi-su/thu-tuong-pham-minh-chinh-than-toc-tao-bao-hon-nua-day-manh-trien-khai-cac-cong-trinh-du-an-ha-tang-giao-thong-184192.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TTXVN",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Thủ tướng Chính phủ Phạm Minh Chính",
                        "type": 1
                    },
                    {
                        "tag": "công trình",
                        "type": 1
                    },
                    {
                        "tag": "dự án quan trọng quốc gia",
                        "type": 1
                    },
                    {
                        "tag": "tháo gỡ khó khăn",
                        "type": 1
                    },
                    {
                        "tag": "vướng mắc",
                        "type": 1
                    }
                ],
                "title": "Thủ tướng Phạm Minh Chính: Thần tốc, táo bạo hơn nữa, đẩy mạnh triển khai các công trình, dự án hạ tầng giao thông",
                "publicationTitle": "Bảo vệ pháp luật",
                "section": "Thời sự",
                "date": "2025-09-11",
                "url": "https://baovephapluat.vn/thoi-su/thu-tuong-pham-minh-chinh-than-toc-tao-bao-hon-nua-day-manh-trien-khai-cac-cong-trinh-du-an-ha-tang-giao-thong-184192.html",
                "abstractNote": "Chiều tối 10 9, Thủ tướng Chính phủ Phạm Minh Chính, Trưởng Ban Chỉ đạo Nhà nước các công trình, dự án quan trọng quốc gia, trọng điểm ngành giao thông vận tải chủ trì họp phiên thứ 20 của Ban Chỉ đạo nhằm rà soát, đôn đốc việc thực hiện các nhiệm vụ sau phiên họp lần thứ 19, đồng thời bàn các giải pháp, tiếp tục tháo gỡ khó khăn, vướng mắc, đẩy...",
                "language": "vi",
                "libraryCatalog": "baovephapluat.vn",
                "shortTitle": "Thủ tướng Phạm Minh Chính"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baovephapluat.vn/quoc-te/tin-tuc/quoc-hoi-phap-bo-phieu-phe-truat-thu-tuong-bayrou-184056.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Văn Phong",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Pháp",
                        "type": 1
                    },
                    {
                        "tag": "bỏ phiếu",
                        "type": 1
                    },
                    {
                        "tag": "bất tín nhiệm",
                        "type": 1
                    },
                    {
                        "tag": "Thủ tướng",
                        "type": 1
                    },
                    {
                        "tag": "Francois Bayrou",
                        "type": 1
                    },
                    {
                        "tag": "nợ công",
                        "type": 1
                    },
                    {
                        "tag": "thắt lưng buộc bụng",
                        "type": 1
                    }
                ],
                "title": "Quốc hội Pháp bỏ phiếu phế truất Thủ tướng Bayrou",
                "publicationTitle": "Bảo vệ pháp luật",
                "section": "Tin tức",
                "date": "2025-09-09",
                "url": "https://baovephapluat.vn/quoc-te/tin-tuc/quoc-hoi-phap-bo-phieu-phe-truat-thu-tuong-bayrou-184056.html",
                "abstractNote": "Chính phủ của Thủ tướng Francois Bayrou đã không vượt qua được cuộc bỏ phiếu tín nhiệm tại Quốc hội, khi có tới 364 573 đại biểu có mặt bỏ phiếu bất tín nhiệm Chính phủ.",
                "language": "vi",
                "libraryCatalog": "baovephapluat.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://baovephapluat.vn/video/tin-tuc/dong-chi-tran-quoc-vuong-tham-quan-gian-trung-bay-vien-kiem-sat-nhan-dan-24450.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [
                    {
                        "tag": "Đồng chí Trần Quốc Vượng tham quan Gian trưng bày Viện kiểm sát nhân dân",
                        "type": 1
                    }
                ],
                "title": "Đồng chí Trần Quốc Vượng tham quan Gian trưng bày Viện kiểm sát nhân dân",
                "publicationTitle": "Bảo vệ pháp luật",
                "url": "https://baovephapluat.vn/video/tin-tuc/dong-chi-tran-quoc-vuong-tham-quan-gian-trung-bay-vien-kiem-sat-nhan-dan-24450.html",
                "abstractNote": "Sáng 11/9/2025 đồng chí Trần Quốc Vượng – nguyên Uỷ viên Bộ Chính trị, nguyên Thường trực Ban Bí thư, nguyên Viện trưởng VKSND tối cao, cùng Lãnh đạo VKSND tối cao đã đến thăm gian trưng bày của Ngành kiểm sát nhân dân.",
                "language": "vi",
                "libraryCatalog": "baovephapluat.vn"
            }
        ]
    }
]
/** END TEST CASES **/
