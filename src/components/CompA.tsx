import React from 'react';
import CompB from './CompB';

const CompA = (value: any) => {
    return (
        <div>
            <h2>Component A</h2>
            <p>{value}</p>
        </div>
    )
}

export default CompA;