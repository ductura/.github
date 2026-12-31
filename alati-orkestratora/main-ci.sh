R=$1; S=$2
for i in $(seq 1 80); do
 x=$(gh api "repos/$R/actions/runs?head_sha=$S&per_page=50" --jq '[.workflow_runs[]|select(.event=="push")]|[(map(select(.status!="completed"))|length),length,(map(select(.conclusion=="failure")|.name)|join("; "))]|@tsv')
 set -- $R $S; o=$(echo "$x"|cut -f1); n=$(echo "$x"|cut -f2)
 [ "${n:-0}" -gt 0 ] && [ "$o" = 0 ] && { echo "main $S gotov; pali: $(echo "$x"|cut -f3)"; exit; }
 sleep 45
done; echo "main $S nije gotov"
