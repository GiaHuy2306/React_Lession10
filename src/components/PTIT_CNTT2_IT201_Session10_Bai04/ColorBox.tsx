import React, { Component } from 'react';
import "./ColorBox.css";

interface ColorBoxProps {
    color: string;
}

class ColorBox extends Component<ColorBoxProps> {
    render() {
        const { color } = this.props;

        return (
            <div className='color-box-container'>
                <div className='color-box' style={{backgroundColor: color}}>
                    Box
                </div>
                <button className='color-label'>{color}</button>
            </div>
        )
    }
}

export default ColorBox;

