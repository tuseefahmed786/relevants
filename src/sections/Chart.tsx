import DonutChart from '@/component/ui/DonutChart';
import Style from '@styles/layout/Chart.module.scss';
export const Chart = () => {
    return (
        <>
            <div className={Style.container}>

                <div className={Style.textContainer}>
                    <div>
                        <h2>Собрали главное о специалистах на Relevants — в цифрах и диаграммах</h2>
                        <p>Это поможет быстро понять, кого можно найти через Relevants, какие направления самые активные и с кем чаще всего стоит сотрудничество.</p>
                    </div>

                    <div className={Style.arrowContainer}>
                        <img src="/Images/arrow.png" alt="arrow image" />
                    </div>
                </div>
                <DonutChart
                    title="По направлениям"
                    imageUrl="/Images/DonutChart.png"
                    data={[
                        { label: 'Дизайн', value: 49, color: '#25252D' },
                        { label: 'Маркетинг', value: 25, color: '#ADDBFF' },
                        { label: 'IT Разработка', value: 19, color: '#CFFFE1' },
                        { label: 'Видеомонтаж, CGIи GameDev', value: 7, color: '#E1CBFF' },
                    ]}
                />
                <DonutChart
                    title="По опыту"
                    imageUrl="/Images/DonutChart_3.png"
                    data={[
                        { label: 'Junior', value: 29, color: '#333' },
                        { label: 'Middle', value: 52, color: '#BFE4FF' },
                        { label: 'Senior', value: 19, color: '#CFFFE1' },
                    ]}
                />
                <DonutChart
                    title="По формату работы"
                    imageUrl="/Images/DonutChart_2.png"
                    data={[
                        { label: 'Проект / парттайм', value: 63, color: '#25252D' },
                        { label: 'Фултайм /найм', value: 37, color: '#BFE4FF' },
                    ]}
                />
            </div>

        </>
    );
};
