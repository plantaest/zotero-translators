{
    "translatorID": "c9ac4107-8038-41c5-86c7-7f61d1fa118f",
    "label": "Hoa học trò",
    "creator": "",
    "target": "^https?://hoahoctro\\.tienphong\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 15:41:34"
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
        const rawAuthorsText = text(doc, '.author');
        const rawAuthors = rawAuthorsText
            .replace(/ảnh tổng hợp từ nhiều nguồn/i, '')
            .replace(/\(.*?\)|theo|ảnh|\./gi, '')
            .split(/-|,|;/)
            .map(s => s.replace(/^.*?:/, '').trim())
            .filter(Boolean);
        const uppercaseRegex = /^[\p{Lu} ]+$/u;
        for (const rawAuthor of rawAuthors) {
            const creator = {
                lastName: uppercaseRegex.test(rawAuthor)
                    ? ZU.capitalizeTitle(rawAuthor, true)
                    : rawAuthor,
                creatorType: 'author'
            };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Hoa học trò';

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
        "url": "https://hoahoctro.tienphong.vn/4-buoc-cham-da-cot-loi-can-lap-lai-trong-ngay-de-cung-cap-du-duong-chat-do-da-post1770529.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Mai Lâm",
                        "creatorType": "author"
                    },
                    {
                        "name": "Quý Hiên",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "chăm sóc da hàng ngày",
                        "type": 1
                    },
                    {
                        "tag": "dưỡng ẩm da mặt",
                        "type": 1
                    },
                    {
                        "tag": "kem chống nắng SPF 30",
                        "type": 1
                    },
                    {
                        "tag": "chăm sóc môi mùa hè",
                        "type": 1
                    },
                    {
                        "tag": "xịt khoáng dưỡng da",
                        "type": 1
                    },
                    {
                        "tag": "quy trình dưỡng da ban ngày",
                        "type": 1
                    },
                    {
                        "tag": "bảo vệ da khỏi tia UV",
                        "type": 1
                    },
                    {
                        "tag": "mẹo làm đẹp mùa hè",
                        "type": 1
                    },
                    {
                        "tag": "thói quen chăm sóc da cơ bản",
                        "type": 1
                    },
                    {
                        "tag": "mẹo dưỡng da cho da nhạy cảm",
                        "type": 1
                    }
                ],
                "title": "4 bước chăm da cốt lõi, cần lặp lại trong ngày để cung cấp đủ dưỡng chất do da",
                "publicationTitle": "Hoa học trò",
                "section": "Hoa học trò,Cẩm nang teen",
                "date": "2025-08-27",
                "url": "https://hoahoctro.tienphong.vn/4-buoc-cham-da-cot-loi-can-lap-lai-trong-ngay-de-cung-cap-du-duong-chat-do-da-post1770529.tpo",
                "abstractNote": "Đối với những ngày nắng nóng, chăm sóc da là việc rất quan trọng để duy trì làn da khỏe đẹp. Dưỡng ẩm, chống nắng, xịt khoáng và dưỡng môi là 4 bước chăm sóc cần được lặp lại ít nhất hai lần trong ngày, để đảm bảo da luôn được cung cấp dưỡng chất và bảo vệ kỹ càng.",
                "language": "vi",
                "libraryCatalog": "hoahoctro.tienphong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://hoahoctro.tienphong.vn/bo-anh-trong-phim-ngoai-doi-cua-dan-dien-vien-mua-do-gay-chu-y-post1774933.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "An Phong",
                        "creatorType": "author"
                    },
                    {
                        "name": "Tuyết Bích Collection",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Mưa Đỏ",
                        "type": 1
                    },
                    {
                        "tag": "diễn viên Mưa Đỏ",
                        "type": 1
                    },
                    {
                        "tag": "dàn diễn viên Mưa Đỏ",
                        "type": 1
                    },
                    {
                        "tag": "phim chiến tranh",
                        "type": 1
                    }
                ],
                "title": "Bộ ảnh trong phim - ngoài đời của dàn diễn viên \"Mưa Đỏ\" gây chú ý",
                "publicationTitle": "Hoa học trò",
                "section": "Ảnh-Clip hay,Hoa học trò",
                "date": "2025-09-02",
                "url": "https://hoahoctro.tienphong.vn/bo-anh-trong-phim-ngoai-doi-cua-dan-dien-vien-mua-do-gay-chu-y-post1774933.tpo",
                "abstractNote": "Loạt ảnh ghép hình ảnh trong phim và đời thực của dàn diễn viên phim Mưa Đỏ khiến netizen thích thú.",
                "language": "vi",
                "libraryCatalog": "hoahoctro.tienphong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://hoahoctro.tienphong.vn/vu-ba-noi-sat-hai-2-chau-ruot-he-lo-hoan-canh-eo-le-cua-gia-dinh-nan-nhan-post1775094.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Linh Lê",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "bà nội sát hại cháu",
                        "type": 1
                    },
                    {
                        "tag": "Hưng Yên",
                        "type": 1
                    },
                    {
                        "tag": "vụ án thương tâm",
                        "type": 1
                    },
                    {
                        "tag": "hoàn cảnh gia đình",
                        "type": 1
                    },
                    {
                        "tag": "truy tố",
                        "type": 1
                    },
                    {
                        "tag": "tử vong trẻ em",
                        "type": 1
                    }
                ],
                "title": "Vụ bà nội sát hại 2 cháu ruột: Hé lộ hoàn cảnh éo le của gia đình nạn nhân",
                "publicationTitle": "Hoa học trò",
                "section": "Hoa học trò,Đời sống",
                "date": "2025-09-03",
                "url": "https://hoahoctro.tienphong.vn/vu-ba-noi-sat-hai-2-chau-ruot-he-lo-hoan-canh-eo-le-cua-gia-dinh-nan-nhan-post1775094.tpo",
                "abstractNote": "Người dân tại thôn Nhạc Miếu, xã Như Quỳnh (Hưng Yên) bàng hoàng phát hiện 2 em nhỏ tử vong bất thường, nghi do chính bà nội sát hại. Vụ việc gây rúng động dư luận bởi tính chất nghiêm trọng và hoàn cảnh gia đình nạn nhân.",
                "language": "vi",
                "libraryCatalog": "hoahoctro.tienphong.vn",
                "shortTitle": "Vụ bà nội sát hại 2 cháu ruột"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://hoahoctro.tienphong.vn/phuong-nam-nhap-vai-den-muc-khong-chiu-thoat-khoi-anh-ta-trong-mua-do-post1775201.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Trí Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Mưa Đỏ",
                        "type": 1
                    },
                    {
                        "tag": "diễn viên Phương Nam",
                        "type": 1
                    },
                    {
                        "tag": "anh Tạ",
                        "type": 1
                    },
                    {
                        "tag": "phim Mưa Đỏ",
                        "type": 1
                    },
                    {
                        "tag": "diễn viên Mưa Đỏ",
                        "type": 1
                    },
                    {
                        "tag": "Nguyễn Phương Nam",
                        "type": 1
                    }
                ],
                "title": "Phương Nam nhập vai đến mức “không chịu” thoát khỏi anh Tạ trong \"Mưa Đỏ\"",
                "publicationTitle": "Hoa học trò",
                "section": "Hậu trường SHOWBIZ,Hoa học trò",
                "date": "2025-09-04",
                "url": "https://hoahoctro.tienphong.vn/phuong-nam-nhap-vai-den-muc-khong-chiu-thoat-khoi-anh-ta-trong-mua-do-post1775201.tpo",
                "abstractNote": "Khi xem Mưa Đỏ, khán giả đặc biệt yêu thích nhân vật tiểu đội trưởng Tạ – dù anh không điển trai như Cường hay Quang, cũng chẳng ngây thơ, đáng yêu như Tú.",
                "language": "vi",
                "libraryCatalog": "hoahoctro.tienphong.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://hoahoctro.tienphong.vn/tphcm-nhung-toa-do-check-in-y-nghia-cho-gen-z-dip-dai-le-quoc-khanh-29-post1772962.tpo",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phi Long",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "địa điểm check-in TP.HCM",
                        "type": 1
                    },
                    {
                        "tag": "con đường bích họa Việt Nam tươi đẹp",
                        "type": 1
                    },
                    {
                        "tag": "bảo tàng Chứng tích Chiến tranh",
                        "type": 1
                    },
                    {
                        "tag": "ga Metro An Phú",
                        "type": 1
                    },
                    {
                        "tag": "hoạt động chụp ảnh 2/9",
                        "type": 1
                    }
                ],
                "title": "TP.HCM: Những \"tọa độ check-in\" ý nghĩa cho Gen Z dịp đại lễ Quốc khánh 2/9",
                "publicationTitle": "Hoa học trò",
                "section": "Hoa học trò,Ăn-Đi-Chill",
                "date": "2025-08-29",
                "url": "https://hoahoctro.tienphong.vn/tphcm-nhung-toa-do-check-in-y-nghia-cho-gen-z-dip-dai-le-quoc-khanh-29-post1772962.tpo",
                "abstractNote": "Hân hoan chào mừng kỷ niệm 80 năm Quốc khánh, hãy cùng điểm qua những địa điểm check-in ý nghĩa tại TP.HCM để hòa cùng bầu không khí lịch sử hào hùng nhé!",
                "language": "vi",
                "libraryCatalog": "hoahoctro.tienphong.vn",
                "shortTitle": "TP.HCM"
            }
        ]
    }
]
/** END TEST CASES **/
