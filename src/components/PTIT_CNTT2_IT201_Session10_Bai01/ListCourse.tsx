import React, { Component } from 'react';
import "./ListCourse.css";
class ListCourse extends Component {
    render() {
        return (
            <div className='list-course'>
                <h3>Danh sách khóa học</h3>
                <ol>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript</li>
                    <li>ReactJS</li>
                </ol>
            </div>
        );
    }
}

export default ListCourse;
