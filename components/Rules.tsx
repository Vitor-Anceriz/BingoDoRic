import styles from "./Rules.module.css";

const Rules: React.FC = () => {
  return (
    <div>
      <h2 className="title">Regras</h2>
      <p className={styles.rules  }>
        ver um video do riczão, lista de palavras 3 categorias. dadas (1x) tem
        de beber 1 gol puxadas (2x) tem de beber 2 goles, lixadas (3x) tem de
        beber 3 goles.... linha = escolher 1 pessoa para tomar 1 shot, bingo =
        todos bebem 1 shot. é possivel a palavra sair mais que uma vez e
        consequentemente é possivel fazer varias linhas e varios bingos
      </p>
    </div>
  );
};

export default Rules;
