// CJS (require e module.exports)
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    entry: './src/index.js', // ponto de entrada para o aplicativo
    output: {//propriedade de saída, qual arquivo será gerado
        path: path.resolve(__dirname + "dist"), //caminho absoluto do diretório
        filename: 'bundle.js' //nome do arquivo gerado
    },
    module: {
        rules: [
            {
            //Regra para arquivos js e jsx
            test: /\.(js|jsx)$/, //expressão regular para identificar os arquivos
            //Excluir arquivos da pasta node_modules
            exclude: /node_modules/,
            // Usar o babel-loader para transpilar os arquivos
            use: {
                loader: 'babel-loader',
                },
            },
        ],
    },
    //Plugins do webpack para gerar o arquivo html
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html', //arquivo de template
        }),
    ],
    //Configuração da resolução de módulos
    resolve: {
        extensions: ['.js', '.jsx'], //extensões que serão resolvidas
    },
    //Configuração do servidor de desenvolvimento
    devServer: {
        static: {
            directory: path.join(__dirname, 'public'), //diretório dos arquivos estáticos
        },
        //Porta do servidor
        port: 3000,
    },
};