{
    "translatorID": "bcf7bb0f-90e6-425f-9200-e3c99df17229",
    "label": "Thời báo Tài chính Việt Nam",
    "creator": "",
    "target": "^https?://thoibaotaichinhvietnam\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-10 16:57:37"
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

        const scriptEl = Array
            .from(doc.querySelectorAll('script[type="application/ld+json"]'))
            .find(s => s.textContent.includes('"@type": "NewsArticle"'));
        if (scriptEl) {
            const data = JSON.parse(scriptEl.textContent);

            item.creators = [];
            const rawAuthorsText = data.author.name;
            const rawAuthors = rawAuthorsText
                .replace(' Thời báo Tài chính Việt Nam', '')
                .replace(/\(.*?\)|theo|ảnh/gi, '')
                .split(/-|,|;/)
                .map(s => s.trim())
                .filter(Boolean);
            for (const rawAuthor of rawAuthors) {
                const creator = { lastName: rawAuthor, creatorType: 'author' };
                item.creators.push(creator);
            }

            item.date = ZU.strToISO(data.datePublished);
        }

        item.publicationTitle = 'Thời báo Tài chính Việt Nam';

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
        "url": "https://thoibaotaichinhvietnam.vn/chung-khoan-ngay-109-dong-tien-than-trong-vn-index-tiep-tuc-tang-diem-183012.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Mai Tấn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "chứng khoán",
                        "type": 1
                    },
                    {
                        "tag": "thị trường chứng khoán",
                        "type": 1
                    },
                    {
                        "tag": "vn-index",
                        "type": 1
                    },
                    {
                        "tag": "thanh khoản",
                        "type": 1
                    }
                ],
                "title": "Chứng khoán ngày 10/9: Dòng tiền thận trọng, VN-Index tiếp tục tăng điểm",
                "publicationTitle": "Thời báo Tài chính Việt Nam",
                "url": "https://thoibaotaichinhvietnam.vn/chung-khoan-ngay-109-dong-tien-than-trong-vn-index-tiep-tuc-tang-diem-183012.html",
                "abstractNote": "Thị trường chứng khoán hôm nay (10/9) mở cửa tiếp tục xu hướng hồi phục đến vùng giá quanh 1.650 điểm, thanh khoản tiếp tục giảm khá mạnh khi tâm lý nhà đầu tư thận trọng nhưng cũng thể hiện áp lực cung không lớn. VN-Index chịu áp lực điều chỉnh về 1.630 điểm và phục hồi cuối phiên.",
                "language": "vi",
                "libraryCatalog": "thoibaotaichinhvietnam.vn",
                "date": "2025-09-10",
                "shortTitle": "Chứng khoán ngày 10/9"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thoibaotaichinhvietnam.vn/infographics-von-dau-tu-thuc-hien-tu-nguon-ngan-sach-nha-nuoc-8-thang-uoc-dat-463200-ty-dong-182810.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phương Anh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Trịnh Tuấn",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "vốn đầu tư",
                        "type": 1
                    },
                    {
                        "tag": "ngân sách nhà nước",
                        "type": 1
                    },
                    {
                        "tag": "8 tháng năm 2025",
                        "type": 1
                    },
                    {
                        "tag": "cục thống kê",
                        "type": 1
                    }
                ],
                "title": "Infographics: Vốn đầu tư thực hiện từ nguồn ngân sách nhà nước 8 tháng ước đạt 463.200 tỷ đồng",
                "publicationTitle": "Thời báo Tài chính Việt Nam",
                "url": "https://thoibaotaichinhvietnam.vn/infographics-von-dau-tu-thuc-hien-tu-nguon-ngan-sach-nha-nuoc-8-thang-uoc-dat-463200-ty-dong-182810.html",
                "abstractNote": "Theo Cục Thống kê, lũy kế 8 tháng năm 2025, vốn đầu tư thực hiện từ nguồn ngân sách nhà nước ước đạt 463.200 tỷ đồng, bằng 48,3% kế hoạch năm và tăng 26,9% so với cùng kỳ năm trước.",
                "language": "vi",
                "libraryCatalog": "thoibaotaichinhvietnam.vn",
                "date": "2025-09-08",
                "shortTitle": "Infographics"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thoibaotaichinhvietnam.vn/trung-quoc-13-nam-lien-dung-top-3-the-gioi-ve-dau-tu-truc-tiep-ra-nuoc-ngoai-182968.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Vietnamplus",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "trung quoc",
                        "type": 1
                    },
                    {
                        "tag": "von FDI ra nuoc ngoai",
                        "type": 1
                    },
                    {
                        "tag": "top 3 thế giới",
                        "type": 1
                    }
                ],
                "title": "Trung Quốc 13 năm liền đứng top 3 thế giới về đầu tư trực tiếp ra nước ngoài",
                "publicationTitle": "Thời báo Tài chính Việt Nam",
                "url": "https://thoibaotaichinhvietnam.vn/trung-quoc-13-nam-lien-dung-top-3-the-gioi-ve-dau-tu-truc-tiep-ra-nuoc-ngoai-182968.html",
                "abstractNote": "Tính đến cuối năm 2024, tổng vốn FDI của Trung Quốc ra nước ngoài đạt 3.140 tỷ USD, bao phủ 190 quốc gia, cho thấy chiến lược mở rộng toàn cầu ngày càng mạnh mẽ và duy trì vị trí hàng đầu thế giới.",
                "language": "vi",
                "libraryCatalog": "thoibaotaichinhvietnam.vn",
                "date": "2025-09-10"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thoibaotaichinhvietnam.vn/doi-moi-tu-duy-huy-dong-nguon-luc-cung-dat-nuoc-vuon-minh-182363-182363.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phương Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Kỷ niệm 80 năm Ngày Truyền thống ngành Tài chính (28/8/1945 - 28/8/2025)",
                        "type": 1
                    },
                    {
                        "tag": "Phó Thủ tướng Hồ Đức Phớc",
                        "type": 1
                    }
                ],
                "title": "Đổi mới tư duy, huy động nguồn lực, cùng đất nước vươn mình",
                "publicationTitle": "Thời báo Tài chính Việt Nam",
                "url": "https://thoibaotaichinhvietnam.vn/doi-moi-tu-duy-huy-dong-nguon-luc-cung-dat-nuoc-vuon-minh-182363-182363.html",
                "abstractNote": "Nhân dịp Kỷ niệm 80 năm Ngày Truyền thống ngành Tài chính (28/8/1945 - 28/8/2025), đồng chí Hồ Đức Phớc - Ủy viên Ban Chấp hành Trung ương Đảng, Phó Thủ tướng Chính phủ đã dành cho Báo Tài chính - Đầu tư cuộc phỏng vấn đặc biệt để nhìn lại chặng đường đã qua, đồng thời, chia sẻ về những định hướng chiến lược cho ngành trong giai đoạn mới, khi cải cách thể chế, khai thông nguồn lực và đổi mới tư duy sẽ quyết định tương lai đất nước.",
                "language": "vi",
                "libraryCatalog": "thoibaotaichinhvietnam.vn",
                "date": "2025-09-01"
            }
        ]
    }
]
/** END TEST CASES **/
