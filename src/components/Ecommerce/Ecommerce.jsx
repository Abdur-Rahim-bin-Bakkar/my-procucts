import React, { use } from 'react';
import Card from './Card';
import { Bar, BarChart, Tooltip, XAxis, YAxis } from 'recharts';

const Ecommerce = ({ callApi, modal }) => {
    const data = use(callApi).data.products
    console.log(data)

    return (
        <div className="">
            <BarChart width={500} height={500} data={data}>
                <XAxis dataKey={'category'}></XAxis>
                <YAxis></YAxis>
                <Bar dataKey={'price'} barSize={20}></Bar>
                <Tooltip></Tooltip>
            </BarChart>
            <div className='p-5 grid md:grid-cols-3 gap-3'>
                {
                    data.map(d => {
                        return (
                            <Card key={d.id} data={d} modal={modal}></Card>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default Ecommerce;