import React, { Component } from 'react';
import "./UserInfor.css"

class UserInfor extends Component {
    render() {
        return (
            <div className='user-infor'>
                <h3>Thông tin cá nhân</h3>
                <ul>
                    <li>Họ và tên: <b>Nguyễn Văn A</b></li>
                    <li>Giới tính: <b>Nam</b></li>
                    <li>Ngày sinh: <b>06/03/2024</b></li>
                    <li>Email: <b>nva@gmail.com</b></li>
                    <li>Địa chỉ: <b>Thanh Xuân, Hà Nội</b></li>
                </ul>
            </div>
        );
    }
}

export default UserInfor;
