let watchlist = [
    {id: `M045`, title: `Chó con`, director: `Hưng`, genre: `Kinh dị`, year: 2005, rating: 3.6},
    {id: `M035`, title: `Mèo con`, director: `Huy`, genre: `Khoa học viễn tưởng`, year: 2008, rating: 1.8},
    {id: `M036`, title: `Gà con`, director: `Hải`, genre: `Hành động`, year: 2003, rating: 2.6},
    {id: `M018`, title: `lợn con`, director: `Bảo`, genre: `tình cảm`, year: 2018, rating: 10},
    {id: `M056`, title: `lợn nhựa`, director: `Quốc`, genre: `Kinh dị`, year: 1936, rating: 6.9},
];
let choice;
function addMovie(watchlist) {
    let id = prompt(`Mời bạn nhập mã phim:`);
    let title = prompt(`Mời bạn nhập tên phim:`);
    let director = prompt(`Mời bạn nhập đạo diễn phim:`);
    let genre = prompt(`Mời bạn nhập thể loại phim:`);
    let year = +prompt(`Mời bạn nhập năm ra mắt phim:`);
    let rating = +prompt(`Mời bạn nhập điểm đánh giá phim:`);
    let newMovie = {
        id: id,
        title: title,
        director: director,
        genre: genre,
        year: year,
        rating: rating,
    }
    watchlist.push(newMovie);
    alert(`Đã thêm phim ${newMovie.title}(${newMovie.year}) vào watchlist`);
    console.table(watchlist);
}
let deleteMovie = (watchlist) => {
    
};
let displayMovie = (watchlist) => {
    let result = `Mời bạn xem danh sách phim hiện có: \n`;
    watchlist.forEach(value => 
        result += `id: ${value.id} | title: ${value.title} | director: ${value.director} | genre: ${value.genre} | year: ${value.year} | rating: ${value.rating} \n`
    );
    console.log(result);
}
let updateMovie = (watchlist) => {
    let flag = 0;
    let findMovie = prompt(`Mời bạn nhập tên phim muốn tìm:`).toLowerCase();
    watchlist.forEach((value) => {
        if(value.title.toLowerCase().includes(findMovie) == true) {
            flag = 1;
            value.rating = +prompt(`Mời bạn nhập lại rating:`);

            value.genre = prompt(`Mời bạn nhập thể loại phim:`);
            console.table(watchlist);
            return;
        }
    });
    if(flag === 0) {
        alert(`Phim ${findMovie} không tồn tại`);
    }
}
let findMovie = (watchlist) => {
let title = (watchlist) => {
    let findTitle = prompt(`Mời bạn nhập tên phim muốn tìm:`).toLowerCase();
    let flag = 0;
    watchlist.forEach((value) => {
        if(value.title.toLowerCase().includes(findTitle) == true) {
            flag = 1;
            alert(`Phim tìm thấy: ${value.title} - Đạo diễn: ${value.director}, Thể loại: ${value.genre}, Năm: ${value.year}, Rating: ${value.rating}/10`);
            return;
        }
    });
    if(flag === 0) {
        alert(`Phim ${findTitle} không tồn tại`);
    }
};
let director = (watchlist) => {
    let findDirector = prompt(`Mời bạn nhập đạo diễn của phim muốn tìm:`).toLowerCase();
    let flag = 0;
    watchlist.forEach((value) => {
        if(value.title.toLowerCase().includes(findDirector) == true) {
            flag = 1;
            alert(`Phim tìm thấy: ${value.title} - Đạo diễn: ${value.director}, Thể loại: ${value.genre}, Năm: ${value.year}, Rating: ${value.rating}/10`);
            return;
        }
    });
    if(flag === 0) {
        alert(`đạo diễn ${findDirector} không tồn tại`);
    }
};
let choice 
    do{
        choice = +prompt(`
            Mời bạn cách sắp sếp:
            1.Tìm theo tên phim
            2.tìm theo tên đạo diễn
            0. Thoát
        `)
        switch (choice) {
            case 1:
                title(watchlist);
                break;
            case 2:
                director(watchlist);
                break;
            }
    }while(choice !== 0);
};
let sortMovies = (watchlist) => {
    let upMovie = (watchlist) => {
        watchlist.sort((a,b) => a.year - b.year);
        console.table(watchlist);
    };
    let downYear = (watchlist) => {
        watchlist.sort((a,b) => b.year - a.year);
        console.table(watchlist);
    };
    let choice 
    do{
        choice = +prompt(`
            Mời bạn cách sắp sếp:
            1.Tăng dần(Theo năm phát hành)
            2.Giảm dần(Theo năm phát hành)
            0. Thoát
        `)
        switch (choice) {
            case 1:
                upMovie(watchlist);
                break;
            case 2:
                downYear(watchlist);
                break;
            }
    }while(choice !== 0);
};
do {
choice = +prompt(`
    quản lý danh sách phim yêu thích:
    1.Thêm phim
    2.Xóa phim
    3.Hiển thị danh sách watchlist
    4.Cập nhật thông tin phim
    5.Tìm phim
    6.Lọc phim theo thể loại
    7.Tính điểm trung bình watchlist
    8.Sắp xếp watchlist theo năm phát hành
    9.Phân tích mức độ "cổ điển" vs "hiện đại" trong watchlist
    0.thoát
`)
    switch (choice) {
        case 1:
            addMovie(watchlist);
            break;
        case 2:
            deleteMovie(watchlist);
            break;
        case 3:
            displayMovie(watchlist);
            break;
        case 4:
            updateMovie(watchlist);
            break;
        case 5:
            findMovie(watchlist);
            break;
        case 6:       
            break;
        case 7:
            break;
        case 8:
            sortMovies(watchlist);
            break;
        case 9:
            
            break;
    }
}while(choice !== 0)