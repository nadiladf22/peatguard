
import { fmt } from '../utils/formatters';

export default function MethodComparison({ evaluation }) {
  const methods = ['linear', 'moving'];

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Variabel</th>
            <th>Metode</th>
            <th>RMSE</th>
            <th>Metrik tambahan</th>
            <th>Data uji</th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(evaluation).flatMap(([key, value]) =>
            methods.map(method => {
              const result = value[method];

              const isRainfall =
                key.toLowerCase().includes('rain') ||
                value.label.toLowerCase().includes('hujan');

              const decimalPlaces = isRainfall ? 6 : 2;

              return (
                <tr key={`${key}-${method}`}>
                  <td>{value.label}</td>

                  <td>
                    {method === 'linear'
                      ? 'Interpolasi linier'
                      : 'Moving average'}
                  </td>

                  <td>{fmt(result.rmse, 4)}</td>

                  <td>
                    <span>
                      {result.metricLabel}:{' '}
                      {fmt(result.metricValue, decimalPlaces)}
                    </span>
                  </td>

                  <td>{value.count}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
